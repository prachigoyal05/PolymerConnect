from django.contrib import admin

from .models import RFQ, RFQItem, RFQNote, RFQStatusHistory


class RFQItemInline(admin.TabularInline):
    model = RFQItem
    extra = 0


class RFQNoteInline(admin.TabularInline):
    model = RFQNote
    extra = 0
    readonly_fields = ("author", "created_at")


class RFQStatusHistoryInline(admin.TabularInline):
    model = RFQStatusHistory
    extra = 0
    readonly_fields = ("old_status", "new_status", "changed_by", "note", "created_at")


@admin.register(RFQ)
class RFQAdmin(admin.ModelAdmin):
    list_display = ("id", "customer", "company_name", "status", "assigned_to", "created_at")
    list_filter = ("status", "assigned_to")
    search_fields = ("customer__username", "company_name", "delivery_location")
    inlines = [RFQItemInline, RFQNoteInline, RFQStatusHistoryInline]
