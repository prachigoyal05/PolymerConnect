from django.contrib import admin
from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "phone",
        "email",
        "subject",
        "is_contacted",
        "created_at",
    )

    list_filter = (
        "is_contacted",
        "created_at",
    )

    search_fields = (
        "name",
        "email",
        "phone",
    )
