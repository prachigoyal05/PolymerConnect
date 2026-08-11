from django.conf import settings
from django.db import models

from core.models import TimeStampedModel
from products.models import Product
from rfq.models import RFQ


class Quotation(TimeStampedModel):
    STATUS_DRAFT = "DRAFT"
    STATUS_SENT = "SENT"
    STATUS_ACCEPTED = "ACCEPTED"
    STATUS_REJECTED = "REJECTED"
    STATUS_EXPIRED = "EXPIRED"

    STATUS_CHOICES = [
        (STATUS_DRAFT, "Draft"),
        (STATUS_SENT, "Sent"),
        (STATUS_ACCEPTED, "Accepted"),
        (STATUS_REJECTED, "Rejected"),
        (STATUS_EXPIRED, "Expired"),
    ]

    rfq = models.ForeignKey(RFQ, on_delete=models.CASCADE, related_name="quotations")
    version = models.PositiveIntegerField(default=1)
    prepared_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True
    )
    valid_until = models.DateField(null=True, blank=True)
    terms_and_conditions = models.TextField(blank=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default=STATUS_DRAFT)

    # Snapshotted at send time — a quotation is a historical document and must
    # not silently change if a later edit touches something upstream.
    total_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)

    pdf = models.FileField(upload_to="quotations/", blank=True, null=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Quotation #{self.id} (v{self.version}) for RFQ #{self.rfq_id}"

    def recalculate_total(self):
        self.total_amount = sum(
            (item.line_total for item in self.items.all()), start=0
        )
        self.save(update_fields=["total_amount", "updated_at"])


class QuotationItem(models.Model):
    quotation = models.ForeignKey(Quotation, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey(Product, on_delete=models.PROTECT)
    quantity = models.PositiveIntegerField(default=1)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    notes = models.CharField(max_length=255, blank=True)

    @property
    def line_total(self):
        return self.unit_price * self.quantity

    def __str__(self):
        return f"{self.product.name} x {self.quantity} @ {self.unit_price}"
