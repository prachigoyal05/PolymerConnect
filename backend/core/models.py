from django.db import models


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class AuditLog(TimeStampedModel):
    ACTION_LOGIN = "LOGIN"
    ACTION_ROLE_CHANGED = "ROLE_CHANGED"
    ACTION_PRODUCT_CREATED = "PRODUCT_CREATED"
    ACTION_PRODUCT_UPDATED = "PRODUCT_UPDATED"
    ACTION_PRODUCT_DELETED = "PRODUCT_DELETED"
    ACTION_CATEGORY_CREATED = "CATEGORY_CREATED"
    ACTION_CATEGORY_UPDATED = "CATEGORY_UPDATED"
    ACTION_CATEGORY_DELETED = "CATEGORY_DELETED"
    ACTION_QUOTATION_CREATED = "QUOTATION_CREATED"
    ACTION_QUOTATION_SENT = "QUOTATION_SENT"

    ACTION_CHOICES = [
        (ACTION_LOGIN, "Login"),
        (ACTION_ROLE_CHANGED, "Role changed"),
        (ACTION_PRODUCT_CREATED, "Product created"),
        (ACTION_PRODUCT_UPDATED, "Product updated"),
        (ACTION_PRODUCT_DELETED, "Product deleted"),
        (ACTION_CATEGORY_CREATED, "Category created"),
        (ACTION_CATEGORY_UPDATED, "Category updated"),
        (ACTION_CATEGORY_DELETED, "Category deleted"),
        (ACTION_QUOTATION_CREATED, "Quotation created"),
        (ACTION_QUOTATION_SENT, "Quotation sent"),
    ]

    actor = models.ForeignKey(
        "auth.User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="audit_logs",
    )
    action = models.CharField(max_length=30, choices=ACTION_CHOICES)
    target_model = models.CharField(max_length=100, blank=True)
    target_id = models.CharField(max_length=50, blank=True)
    description = models.TextField(blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.action} by {self.actor} at {self.created_at}"
