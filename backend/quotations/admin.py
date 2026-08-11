from django.contrib import admin

from .models import Quotation, QuotationItem


class QuotationItemInline(admin.TabularInline):
    model = QuotationItem
    extra = 0


@admin.register(Quotation)
class QuotationAdmin(admin.ModelAdmin):
    list_display = ("id", "rfq", "version", "status", "prepared_by", "total_amount", "created_at")
    list_filter = ("status",)
    inlines = [QuotationItemInline]
