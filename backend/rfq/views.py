from django.contrib.auth.models import User
from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from cart.models import Cart
from core.emails import send_rfq_assigned_email, send_rfq_status_email, send_rfq_submitted_email
from core.permissions import IsSalesOrAdmin

from .models import RFQ, RFQItem, RFQNote
from .serializers import (
    RFQCreateSerializer,
    RFQCustomerDetailSerializer,
    RFQListSerializer,
    RFQNoteSerializer,
    RFQStaffDetailSerializer,
)
from .services import transition_rfq_status


def _role(user):
    return getattr(getattr(user, "profile", None), "role", None)


def _get_visible_rfq(request, pk):
    rfq = get_object_or_404(RFQ, pk=pk)
    role = _role(request.user)

    if role == "customer" and rfq.customer_id != request.user.id:
        raise PermissionDenied("You do not have access to this RFQ.")
    if role == "sales_executive" and rfq.assigned_to_id not in (None, request.user.id):
        raise PermissionDenied("This RFQ is assigned to another sales executive.")

    return rfq


class RFQCreateAPIView(APIView):
    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        cart = Cart.objects.filter(user=request.user).first()
        if not cart or not cart.items.exists():
            return Response(
                {"detail": "Your quote list is empty."}, status=status.HTTP_400_BAD_REQUEST
            )

        serializer = RFQCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        rfq = serializer.save(customer=request.user)

        RFQItem.objects.bulk_create([
            RFQItem(rfq=rfq, product=item.product, quantity=item.quantity)
            for item in cart.items.select_related("product")
        ])

        cart.items.all().delete()

        send_rfq_submitted_email(rfq)

        detail_serializer = RFQCustomerDetailSerializer(rfq)
        return Response(detail_serializer.data, status=status.HTTP_201_CREATED)


class RFQListAPIView(generics.ListAPIView):
    serializer_class = RFQListSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        role = _role(user)

        if role == "admin":
            return RFQ.objects.all()
        if role == "sales_executive":
            return RFQ.objects.filter(Q(assigned_to=user) | Q(assigned_to__isnull=True))
        return RFQ.objects.filter(customer=user)


class RFQDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        rfq = _get_visible_rfq(request, pk)
        role = _role(request.user)

        if role in ("sales_executive", "admin"):
            serializer = RFQStaffDetailSerializer(rfq)
        else:
            serializer = RFQCustomerDetailSerializer(rfq)

        return Response(serializer.data)


class RFQStatusUpdateAPIView(APIView):
    permission_classes = [IsSalesOrAdmin]

    def patch(self, request, pk):
        rfq = _get_visible_rfq(request, pk)
        new_status = request.data.get("status")
        note = request.data.get("note", "")

        try:
            transition_rfq_status(rfq, new_status, request.user, note=note)
        except ValidationError as exc:
            return Response({"detail": exc.message}, status=status.HTTP_400_BAD_REQUEST)

        send_rfq_status_email(rfq, note=note)

        return Response(RFQStaffDetailSerializer(rfq).data)


class RFQAssignAPIView(APIView):
    permission_classes = [IsSalesOrAdmin]

    def patch(self, request, pk):
        rfq = get_object_or_404(RFQ, pk=pk)
        assigned_to_id = request.data.get("assigned_to")

        if assigned_to_id is None:
            rfq.assigned_to = None
        else:
            rfq.assigned_to = get_object_or_404(User, pk=assigned_to_id)

        rfq.save(update_fields=["assigned_to", "updated_at"])
        send_rfq_assigned_email(rfq)
        return Response(RFQStaffDetailSerializer(rfq).data)


class RFQNoteListCreateAPIView(APIView):
    permission_classes = [IsSalesOrAdmin]

    def get(self, request, pk):
        rfq = _get_visible_rfq(request, pk)
        notes = rfq.notes.all()
        return Response(RFQNoteSerializer(notes, many=True).data)

    def post(self, request, pk):
        rfq = _get_visible_rfq(request, pk)
        serializer = RFQNoteSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        note = RFQNote.objects.create(
            rfq=rfq,
            author=request.user,
            note=serializer.validated_data["note"],
            is_follow_up=serializer.validated_data.get("is_follow_up", False),
            follow_up_date=serializer.validated_data.get("follow_up_date"),
        )
        return Response(RFQNoteSerializer(note).data, status=status.HTTP_201_CREATED)
