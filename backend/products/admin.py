from django.contrib import admin
from django.utils.html import format_html

from core.audit import log_action
from core.models import AuditLog

from .models import Category, Product


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "slug")
    search_fields = ("name",)
    prepopulated_fields = {"slug": ("name",)}

    def save_model(self, request, obj, form, change):
        super().save_model(request, obj, form, change)
        action = AuditLog.ACTION_CATEGORY_UPDATED if change else AuditLog.ACTION_CATEGORY_CREATED
        log_action(request.user, action, target=obj, description=obj.name)

    def delete_model(self, request, obj):
        log_action(request.user, AuditLog.ACTION_CATEGORY_DELETED, target=obj, description=obj.name)
        super().delete_model(request, obj)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "image_preview",
        "name",
        "category",
        "capacity",
        "weight",
        "color",
        "brand",
        "is_available",
    )

    list_display_links = ("id", "name")

    list_editable = ("is_available",)

    list_filter = (
        "category",
        "brand",
        "weight",
        "is_available",
    )

    search_fields = (
        "name",
        "brand",
        "color",
    )

    autocomplete_fields = ("category",)

    ordering = ("id",)

    def image_preview(self, obj):
        if obj.image:
            return format_html(
                '<img src="{}" style="height:45px; width:45px; object-fit:cover; border-radius:6px;" />',
                obj.image.url,
            )
        return "-"

    image_preview.short_description = "Image"

    def save_model(self, request, obj, form, change):
        super().save_model(request, obj, form, change)
        action = AuditLog.ACTION_PRODUCT_UPDATED if change else AuditLog.ACTION_PRODUCT_CREATED
        log_action(request.user, action, target=obj, description=obj.name)

    def delete_model(self, request, obj):
        log_action(request.user, AuditLog.ACTION_PRODUCT_DELETED, target=obj, description=obj.name)
        super().delete_model(request, obj)
