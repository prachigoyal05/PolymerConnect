from datetime import timedelta

from django.contrib.auth.models import User
from django.db.models import Count, Sum
from django.db.models.functions import TruncDate
from django.utils import timezone
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from core.models import AuditLog
from orders.models import Order
from rfq.models import RFQ, RFQItem, RFQStatusHistory


def _status_counts(queryset, status_field="status"):
    rows = queryset.values(status_field).annotate(count=Count("id"))
    return {row[status_field]: row["count"] for row in rows}


def _avg_days_to_quote(rfq_ids):
    if not rfq_ids:
        return None

    first_quote_dates = dict(
        RFQStatusHistory.objects.filter(
            rfq_id__in=rfq_ids, new_status=RFQ.STATUS_QUOTATION_SENT
        )
        .order_by("rfq_id", "created_at")
        .distinct("rfq_id")
        .values_list("rfq_id", "created_at")
    )
    rfq_created = dict(RFQ.objects.filter(id__in=first_quote_dates.keys()).values_list("id", "created_at"))

    if not first_quote_dates:
        return None

    total_days = sum(
        (first_quote_dates[rfq_id] - rfq_created[rfq_id]).total_seconds() / 86400
        for rfq_id in first_quote_dates
    )
    return round(total_days / len(first_quote_dates), 1)


def _sales_performance(sales_users, rfq_queryset):
    performance = []
    for user in sales_users:
        assigned = rfq_queryset.filter(assigned_to=user)
        assigned_count = assigned.count()
        accepted_count = assigned.filter(status=RFQ.STATUS_ACCEPTED).count()
        rejected_count = assigned.filter(status=RFQ.STATUS_REJECTED).count()
        closed = accepted_count + rejected_count
        conversion_rate = round(accepted_count / closed * 100, 1) if closed else None

        performance.append({
            "sales_executive": user.username,
            "assigned_count": assigned_count,
            "accepted_count": accepted_count,
            "rejected_count": rejected_count,
            "conversion_rate": conversion_rate,
            "avg_days_to_quote": _avg_days_to_quote(list(assigned.values_list("id", flat=True))),
        })
    return performance


class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        role = getattr(getattr(request.user, "profile", None), "role", None)

        # Sales executives and admins share one staff dashboard — no separate
        # scoped-down view for sales.
        if role in ("admin", "sales_executive"):
            return Response(self._admin_dashboard())
        return Response(self._customer_dashboard(request.user))

    def _admin_dashboard(self):
        since = timezone.now() - timedelta(days=30)

        rfq_over_time = list(
            RFQ.objects.filter(created_at__gte=since)
            .annotate(date=TruncDate("created_at"))
            .values("date")
            .annotate(count=Count("id"))
            .order_by("date")
        )

        top_products = list(
            RFQItem.objects.values("product__name")
            .annotate(total_quantity=Sum("quantity"))
            .order_by("-total_quantity")[:5]
        )

        sales_users = User.objects.filter(profile__role="sales_executive")

        return {
            "rfq_status_counts": _status_counts(RFQ.objects.all()),
            "rfq_over_time": rfq_over_time,
            "top_products": [
                {"product": row["product__name"], "total_quantity": row["total_quantity"]}
                for row in top_products
            ],
            "sales_performance": _sales_performance(sales_users, RFQ.objects.all()),
            "order_status_counts": _status_counts(Order.objects.all()),
            "payment_status_counts": _status_counts(Order.objects.all(), "payment_status"),
            "recent_activity": list(
                AuditLog.objects.select_related("actor").all()[:15].values(
                    "action", "actor__username", "description", "created_at"
                )
            ),
        }

    def _customer_dashboard(self, user):
        return {
            "own_rfq_status_counts": _status_counts(RFQ.objects.filter(customer=user)),
            "own_order_status_counts": _status_counts(Order.objects.filter(customer=user)),
        }
