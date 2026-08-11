from django.core.exceptions import ValidationError
from django.db import transaction

from .models import Order, OrderStatusHistory

ALLOWED_TRANSITIONS = {
    Order.STATUS_CONFIRMED: {Order.STATUS_IN_PRODUCTION, Order.STATUS_CANCELLED},
    Order.STATUS_IN_PRODUCTION: {Order.STATUS_DISPATCHED, Order.STATUS_CANCELLED},
    Order.STATUS_DISPATCHED: {Order.STATUS_DELIVERED},
    Order.STATUS_DELIVERED: set(),
    Order.STATUS_CANCELLED: set(),
}


@transaction.atomic
def transition_order_status(order, new_status, actor, note=""):
    allowed = ALLOWED_TRANSITIONS.get(order.status, set())
    if new_status not in allowed:
        raise ValidationError(
            f"Cannot transition Order from '{order.status}' to '{new_status}'."
        )

    old_status = order.status
    order.status = new_status
    order.save(update_fields=["status", "updated_at"])

    OrderStatusHistory.objects.create(
        order=order,
        old_status=old_status,
        new_status=new_status,
        changed_by=actor,
        note=note,
    )
    return order
