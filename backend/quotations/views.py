from django.core.exceptions import ValidationError
from django.db import transaction
from django.http import FileResponse
from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from core.audit import log_action
from core.emails import send_quotation_sent_email
from core.models import AuditLog
from core.permissions import IsSalesOrAdmin
from rfq.models import RFQ
from rfq.services import transition_rfq_status
from rfq.views import _get_visible_rfq

from .models import Quotation, QuotationItem
from .pdf import generate_quotation_pdf
from .serializers import QuotationCreateSerializer, QuotationListSerializer, QuotationSerializer


class QuotationListAPIView(generics.ListAPIView):

    queryset = Quotation.objects.select_related("rfq", "rfq__customer", "prepared_by").all()

    serializer_class = QuotationListSerializer

    permission_classes = [IsSalesOrAdmin]


def _get_visible_quotation(request, pk):
    quotation = get_object_or_404(Quotation, pk=pk)
    _get_visible_rfq(request, quotation.rfq_id)  # raises PermissionDenied/404 if not visible
    return quotation


class QuotationListCreateAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, rfq_id):
        rfq = _get_visible_rfq(request, rfq_id)
        role = getattr(getattr(request.user, "profile", None), "role", None)

        quotations = rfq.quotations.all()
        if role not in ("sales_executive", "admin"):
            quotations = quotations.exclude(status=Quotation.STATUS_DRAFT)

        return Response(QuotationSerializer(quotations, many=True).data)

    @transaction.atomic
    def post(self, request, rfq_id):
        if getattr(getattr(request.user, "profile", None), "role", None) not in (
            "sales_executive",
            "admin",
        ):
            return Response(
                {"detail": "Only sales staff can prepare quotations."},
                status=status.HTTP_403_FORBIDDEN,
            )

        rfq = get_object_or_404(RFQ, pk=rfq_id)

        serializer = QuotationCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        next_version = (rfq.quotations.count()) + 1
        quotation = Quotation.objects.create(
            rfq=rfq,
            version=next_version,
            prepared_by=request.user,
            valid_until=data.get("valid_until"),
            terms_and_conditions=data.get("terms_and_conditions", ""),
        )

        QuotationItem.objects.bulk_create([
            QuotationItem(
                quotation=quotation,
                product=item["product_id"],
                quantity=item["quantity"],
                unit_price=item["unit_price"],
                notes=item.get("notes", ""),
            )
            for item in data["items"]
        ])
        quotation.recalculate_total()

        log_action(
            request.user, AuditLog.ACTION_QUOTATION_CREATED, target=quotation,
            description=f"Quotation v{quotation.version} for RFQ #{rfq.id}"
        )

        return Response(QuotationSerializer(quotation).data, status=status.HTTP_201_CREATED)


class QuotationDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        quotation = _get_visible_quotation(request, pk)
        return Response(QuotationSerializer(quotation).data)


class QuotationSendAPIView(APIView):
    permission_classes = [IsSalesOrAdmin]

    @transaction.atomic
    def post(self, request, pk):
        quotation = _get_visible_quotation(request, pk)

        if quotation.status != Quotation.STATUS_DRAFT:
            return Response(
                {"detail": "Only a draft quotation can be sent."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            transition_rfq_status(
                quotation.rfq, RFQ.STATUS_QUOTATION_SENT, request.user,
                note=f"Quotation #{quotation.id} (v{quotation.version}) sent"
            )
        except ValidationError as exc:
            return Response({"detail": exc.message}, status=status.HTTP_400_BAD_REQUEST)

        generate_quotation_pdf(quotation)
        quotation.status = Quotation.STATUS_SENT
        quotation.save(update_fields=["status", "updated_at"])

        send_quotation_sent_email(quotation)

        log_action(
            request.user, AuditLog.ACTION_QUOTATION_SENT, target=quotation,
            description=f"Quotation v{quotation.version} for RFQ #{quotation.rfq_id}"
        )

        return Response(QuotationSerializer(quotation).data)


class QuotationAcceptAPIView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request, pk):
        quotation = _get_visible_quotation(request, pk)

        if quotation.rfq.customer_id != request.user.id:
            return Response(
                {"detail": "Only the requesting customer can accept this quotation."},
                status=status.HTTP_403_FORBIDDEN,
            )
        if quotation.status != Quotation.STATUS_SENT:
            return Response(
                {"detail": "Only a sent quotation can be accepted."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            transition_rfq_status(quotation.rfq, RFQ.STATUS_ACCEPTED, request.user)
        except ValidationError as exc:
            return Response({"detail": exc.message}, status=status.HTTP_400_BAD_REQUEST)

        quotation.status = Quotation.STATUS_ACCEPTED
        quotation.save(update_fields=["status", "updated_at"])

        from orders.models import Order

        Order.objects.create(
            quotation=quotation,
            customer=quotation.rfq.customer,
            delivery_location=quotation.rfq.delivery_location,
        )

        return Response(QuotationSerializer(quotation).data)


class QuotationRejectAPIView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request, pk):
        quotation = _get_visible_quotation(request, pk)

        if quotation.rfq.customer_id != request.user.id:
            return Response(
                {"detail": "Only the requesting customer can reject this quotation."},
                status=status.HTTP_403_FORBIDDEN,
            )
        if quotation.status != Quotation.STATUS_SENT:
            return Response(
                {"detail": "Only a sent quotation can be rejected."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            transition_rfq_status(quotation.rfq, RFQ.STATUS_REJECTED, request.user)
        except ValidationError as exc:
            return Response({"detail": exc.message}, status=status.HTTP_400_BAD_REQUEST)

        quotation.status = Quotation.STATUS_REJECTED
        quotation.save(update_fields=["status", "updated_at"])

        return Response(QuotationSerializer(quotation).data)


class QuotationPDFDownloadAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        quotation = _get_visible_quotation(request, pk)

        if not quotation.pdf:
            return Response(
                {"detail": "This quotation has not been sent yet."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return FileResponse(
            quotation.pdf.open("rb"),
            as_attachment=True,
            filename=f"quotation_{quotation.id}_v{quotation.version}.pdf",
        )
