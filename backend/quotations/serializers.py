from rest_framework import serializers

from products.models import Product
from products.serializers import ProductSerializer

from .models import Quotation, QuotationItem


class QuotationItemInputSerializer(serializers.Serializer):
    product_id = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())
    quantity = serializers.IntegerField(min_value=1)
    unit_price = serializers.DecimalField(max_digits=10, decimal_places=2, min_value=0)
    notes = serializers.CharField(required=False, allow_blank=True, default="")


class QuotationItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    line_total = serializers.DecimalField(max_digits=12, decimal_places=2, read_only=True)

    class Meta:
        model = QuotationItem
        fields = ("id", "product", "quantity", "unit_price", "notes", "line_total")


class QuotationSerializer(serializers.ModelSerializer):
    prepared_by = serializers.CharField(source="prepared_by.username", read_only=True, default=None)
    items = QuotationItemSerializer(many=True, read_only=True)

    class Meta:
        model = Quotation
        fields = (
            "id",
            "rfq",
            "version",
            "prepared_by",
            "valid_until",
            "terms_and_conditions",
            "status",
            "total_amount",
            "pdf",
            "items",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("status", "total_amount", "pdf", "version")


class QuotationCreateSerializer(serializers.Serializer):
    valid_until = serializers.DateField(required=False, allow_null=True)
    terms_and_conditions = serializers.CharField(required=False, allow_blank=True, default="")
    items = QuotationItemInputSerializer(many=True)

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError("A quotation needs at least one item.")
        return value
