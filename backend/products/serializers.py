from rest_framework import serializers

from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ("id", "name", "slug", "description", "image")


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source="category", write_only=True
    )

    class Meta:
        model = Product
        fields = (
            "id",
            "name",
            "category",
            "category_id",
            "capacity",
            "weight",
            "brand",
            "color",
            "image",
            "description",
            "brochure",
            "is_available",
            "created_at",
            "updated_at",
        )
