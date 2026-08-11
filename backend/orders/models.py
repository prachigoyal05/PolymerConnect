from django.conf import settings
from django.db import models

from core.models import TimeStampedModel
from quotations.models import Quotation


class Order(TimeStampedModel):
    STATUS_CONFIRMED = "CONFIRMED"
    STATUS_IN_PRODUCTION = "IN_PRODUCTION"
    STATUS_DISPATCHED = "DISPATCHED"
    STATUS_DELIVERED = "DELIVERED"
    STATUS_CANCELLED = "CANCELLED"

    STATUS_CHOICES = [
        (STATUS_CONFIRMED, "Confirmed"),
        (STATUS_IN_PRODUCTION, "In Production"),
        (STATUS_DISPATCHED, "Dispatched"),
        (STATUS_DELIVERED, "Delivered"),
        (STATUS_CANCELLED, "Cancelled"),
    ]

    PAYMENT_PENDING = "PENDING"
    PAYMENT_ADVANCE_RECEIVED = "ADVANCE_RECEIVED"
    PAYMENT_FULL_RECEIVED = "FULL_RECEIVED"

    PAYMENT_STATUS_CHOICES = [
        (PAYMENT_PENDING, "Pending"),
        (PAYMENT_ADVANCE_RECEIVED, "Advance Received"),
        (PAYMENT_FULL_RECEIVED, "Full Received"),
    ]

    quotation = models.OneToOneField(Quotation, on_delete=models.PROTECT, related_name="order")
    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="orders"
    )
    order_number = models.CharField(max_length=20, unique=True, blank=True)

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_CONFIRMED)
    delivery_location = models.CharField(max_length=255)
    expected_dispatch_date = models.DateField(null=True, blank=True)
    actual_dispatch_date = models.DateField(null=True, blank=True)
    tracking_info = models.CharField(max_length=255, blank=True)

    # Staff-only bookkeeping label. No amounts, no customer visibility, no
    # payment processing — the owner reconciles actual payment offline.
    payment_status = models.CharField(
        max_length=20, choices=PAYMENT_STATUS_CHOICES, default=PAYMENT_PENDING
    )

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        is_new = self._state.adding
        super().save(*args, **kwargs)
        if is_new and not self.order_number:
            self.order_number = f"ORD-{self.id:05d}"
            super().save(update_fields=["order_number"])

    def __str__(self):
        return self.order_number or f"Order #{self.id}"


class OrderStatusHistory(TimeStampedModel):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="status_history")
    old_status = models.CharField(max_length=20, blank=True)
    new_status = models.CharField(max_length=20)
    changed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True
    )
    note = models.TextField(blank=True)

    class Meta:
        ordering = ["created_at"]

    def __str__(self):
        return f"Order #{self.order_id}: {self.old_status} -> {self.new_status}"
