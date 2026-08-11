from django.core.exceptions import ValidationError
from django.shortcuts import get_object_or_404
from rest_framework import generics, status
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from core.emails import send_order_status_email
from core.permissions import IsSalesOrAdmin

from .models import Order
from .serializers import OrderCustomerDetailSerializer, OrderListSerializer, OrderStaffDetailSerializer
from .services import transition_order_status


def _role(user):
    return getattr(getattr(user, "profile", None), "role", None)


def _get_visible_order(request, pk):
    order = get_object_or_404(Order, pk=pk)
    if _role(request.user) not in ("sales_executive", "admin") and order.customer_id != request.user.id:
        raise PermissionDenied("You do not have access to this order.")
    return order


class OrderListAPIView(generics.ListAPIView):
    serializer_class = OrderListSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if _role(user) in ("sales_executive", "admin"):
            return Order.objects.all()
        return Order.objects.filter(customer=user)


class OrderDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        order = _get_visible_order(request, pk)
        if _role(request.user) in ("sales_executive", "admin"):
            serializer = OrderStaffDetailSerializer(order)
        else:
            serializer = OrderCustomerDetailSerializer(order)
        return Response(serializer.data)


class OrderStatusUpdateAPIView(APIView):
    permission_classes = [IsSalesOrAdmin]

    def patch(self, request, pk):
        order = _get_visible_order(request, pk)
        new_status = request.data.get("status")
        note = request.data.get("note", "")

        try:
            transition_order_status(order, new_status, request.user, note=note)
        except ValidationError as exc:
            return Response({"detail": exc.message}, status=status.HTTP_400_BAD_REQUEST)

        send_order_status_email(order)

        return Response(OrderStaffDetailSerializer(order).data)


class OrderPaymentStatusUpdateAPIView(APIView):
    permission_classes = [IsSalesOrAdmin]

    def patch(self, request, pk):
        order = _get_visible_order(request, pk)
        new_payment_status = request.data.get("payment_status")

        valid_choices = dict(Order.PAYMENT_STATUS_CHOICES)
        if new_payment_status not in valid_choices:
            return Response(
                {"detail": f"Invalid payment status. Choose from {list(valid_choices)}."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        order.payment_status = new_payment_status
        order.save(update_fields=["payment_status", "updated_at"])

        return Response(OrderStaffDetailSerializer(order).data)
