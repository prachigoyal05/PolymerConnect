from django.core.mail import send_mail
from django.template.loader import render_to_string


def _send(subject, template, context, to):
    if not to:
        return
    body = render_to_string(template, context)
    send_mail(subject, body, None, [to], fail_silently=True)


def send_rfq_submitted_email(rfq):
    _send(
        f"RFQ #{rfq.id} received",
        "emails/rfq_submitted.txt",
        {"rfq": rfq},
        rfq.customer.email,
    )


def send_rfq_assigned_email(rfq):
    if not rfq.assigned_to:
        return
    _send(
        f"RFQ #{rfq.id} assigned to you",
        "emails/rfq_assigned.txt",
        {"rfq": rfq, "sales_user": rfq.assigned_to},
        rfq.assigned_to.email,
    )


def send_rfq_status_email(rfq, note=""):
    _send(
        f"RFQ #{rfq.id} status update: {rfq.status}",
        "emails/rfq_status_changed.txt",
        {"rfq": rfq, "note": note},
        rfq.customer.email,
    )


def send_quotation_sent_email(quotation):
    _send(
        f"Quotation ready for RFQ #{quotation.rfq_id}",
        "emails/quotation_sent.txt",
        {"quotation": quotation},
        quotation.rfq.customer.email,
    )


def send_order_status_email(order):
    _send(
        f"Order {order.order_number} status update: {order.status}",
        "emails/order_status_changed.txt",
        {"order": order},
        order.customer.email,
    )


def send_followup_reminder_email(note):
    if not note.author:
        return
    _send(
        f"Follow-up reminder: RFQ #{note.rfq_id}",
        "emails/followup_reminder.txt",
        {"note": note},
        note.author.email,
    )
