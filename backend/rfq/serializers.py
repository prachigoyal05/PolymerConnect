from rest_framework import serializers

from products.serializers import ProductSerializer

from .models import RFQ, RFQItem, RFQNote, RFQStatusHistory


class RFQItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)

    class Meta:
        model = RFQItem
        fields = ("id", "product", "quantity", "note")


class RFQStatusHistorySerializer(serializers.ModelSerializer):
    changed_by = serializers.CharField(source="changed_by.username", read_only=True)

    class Meta:
        model = RFQStatusHistory
        fields = ("id", "old_status", "new_status", "changed_by", "note", "created_at")


class RFQNoteSerializer(serializers.ModelSerializer):
    author = serializers.CharField(source="author.username", read_only=True)

    class Meta:
        model = RFQNote
        fields = ("id", "author", "note", "is_follow_up", "follow_up_date", "created_at")
        read_only_fields = ("author",)


class RFQListSerializer(serializers.ModelSerializer):
    customer = serializers.CharField(source="customer.username", read_only=True)
    assigned_to = serializers.CharField(source="assigned_to.username", read_only=True, default=None)
    item_count = serializers.IntegerField(source="items.count", read_only=True)

    class Meta:
        model = RFQ
        fields = (
            "id",
            "customer",
            "company_name",
            "delivery_location",
            "status",
            "assigned_to",
            "item_count",
            "created_at",
        )


class RFQCustomerDetailSerializer(serializers.ModelSerializer):
    customer = serializers.CharField(source="customer.username", read_only=True)
    items = RFQItemSerializer(many=True, read_only=True)
    status_history = RFQStatusHistorySerializer(many=True, read_only=True)

    class Meta:
        model = RFQ
        fields = (
            "id",
            "customer",
            "company_name",
            "contact_phone",
            "delivery_location",
            "additional_requirements",
            "status",
            "items",
            "status_history",
            "created_at",
            "updated_at",
        )


class RFQStaffDetailSerializer(RFQCustomerDetailSerializer):
    assigned_to = serializers.CharField(source="assigned_to.username", read_only=True, default=None)
    notes = RFQNoteSerializer(many=True, read_only=True)

    class Meta(RFQCustomerDetailSerializer.Meta):
        fields = RFQCustomerDetailSerializer.Meta.fields + ("assigned_to", "notes")


class RFQCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = RFQ
        fields = ("company_name", "contact_phone", "delivery_location", "additional_requirements")
