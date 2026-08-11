from django.core.exceptions import ValidationError
from django.db import transaction

from .models import RFQ, RFQStatusHistory

ALLOWED_TRANSITIONS = {
    RFQ.STATUS_NEW: {RFQ.STATUS_IN_REVIEW, RFQ.STATUS_REJECTED},
    RFQ.STATUS_IN_REVIEW: {RFQ.STATUS_QUOTATION_SENT, RFQ.STATUS_REJECTED},
    RFQ.STATUS_QUOTATION_SENT: {RFQ.STATUS_NEGOTIATION, RFQ.STATUS_ACCEPTED, RFQ.STATUS_REJECTED},
    RFQ.STATUS_NEGOTIATION: {RFQ.STATUS_QUOTATION_SENT, RFQ.STATUS_ACCEPTED, RFQ.STATUS_REJECTED},
    RFQ.STATUS_ACCEPTED: {RFQ.STATUS_CLOSED},
    RFQ.STATUS_REJECTED: {RFQ.STATUS_CLOSED},
    RFQ.STATUS_CLOSED: set(),
}


@transaction.atomic
def transition_rfq_status(rfq, new_status, actor, note=""):
    allowed = ALLOWED_TRANSITIONS.get(rfq.status, set())
    if new_status not in allowed:
        raise ValidationError(
            f"Cannot transition RFQ from '{rfq.status}' to '{new_status}'."
        )

    old_status = rfq.status
    rfq.status = new_status
    rfq.save(update_fields=["status", "updated_at"])

    RFQStatusHistory.objects.create(
        rfq=rfq,
        old_status=old_status,
        new_status=new_status,
        changed_by=actor,
        note=note,
    )
    return rfq
