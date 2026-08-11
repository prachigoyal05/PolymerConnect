from rest_framework import serializers

from .models import Order, OrderStatusHistory


class OrderStatusHistorySerializer(serializers.ModelSerializer):
    changed_by = serializers.CharField(source="changed_by.username", read_only=True)

    class Meta:
        model = OrderStatusHistory
        fields = ("id", "old_status", "new_status", "changed_by", "note", "created_at")


class OrderListSerializer(serializers.ModelSerializer):
    customer = serializers.CharField(source="customer.username", read_only=True)

    class Meta:
        model = Order
        fields = (
            "id",
            "order_number",
            "customer",
            "status",
            "delivery_location",
            "created_at",
        )


class OrderCustomerDetailSerializer(serializers.ModelSerializer):
    customer = serializers.CharField(source="customer.username", read_only=True)
    status_history = OrderStatusHistorySerializer(many=True, read_only=True)
    quotation_total = serializers.DecimalField(
        source="quotation.total_amount", max_digits=12, decimal_places=2, read_only=True
    )

    class Meta:
        model = Order
        fields = (
            "id",
            "order_number",
            "customer",
            "quotation",
            "quotation_total",
            "status",
            "delivery_location",
            "expected_dispatch_date",
            "actual_dispatch_date",
            "tracking_info",
            "status_history",
            "created_at",
            "updated_at",
        )


class OrderStaffDetailSerializer(OrderCustomerDetailSerializer):
    class Meta(OrderCustomerDetailSerializer.Meta):
        fields = OrderCustomerDetailSerializer.Meta.fields + ("payment_status",)
