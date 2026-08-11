from django.contrib import admin

from core.audit import log_action
from core.models import AuditLog

from .models import Profile


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "role", "phone", "company_name")
    list_filter = ("role",)
    search_fields = ("user__username", "user__email", "company_name")

    def save_model(self, request, obj, form, change):
        role_changed = change and "role" in form.changed_data
        super().save_model(request, obj, form, change)
        if role_changed:
            log_action(
                request.user, AuditLog.ACTION_ROLE_CHANGED, target=obj.user,
                description=f"{obj.user.username} role changed to {obj.role}"
            )
