from decimal import Decimal

from rest_framework import status
from rest_framework.test import APITestCase

from core.test_utils import create_user
from quotations.models import Quotation
from rfq.models import RFQ

from .models import Order


class OrderStatusTransitionTests(APITestCase):
    def setUp(self):
        self.customer = create_user("ocust1")
        self.sales = create_user("osales1", role="sales_executive")
        rfq = RFQ.objects.create(customer=self.customer, delivery_location="Shimla")
        quotation = Quotation.objects.create(rfq=rfq, version=1, total_amount=Decimal("1800.00"))
        self.order = Order.objects.create(
            quotation=quotation, customer=self.customer, delivery_location="Shimla"
        )

    def test_order_number_is_auto_generated(self):
        self.assertTrue(self.order.order_number.startswith("ORD-"))

    def test_valid_transition_succeeds(self):
        self.client.force_authenticate(self.sales)
        response = self.client.patch(
            f"/api/orders/{self.order.id}/status/", {"status": "IN_PRODUCTION"}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.order.refresh_from_db()
        self.assertEqual(self.order.status, Order.STATUS_IN_PRODUCTION)

    def test_invalid_transition_is_rejected(self):
        self.client.force_authenticate(self.sales)
        response = self.client.patch(f"/api/orders/{self.order.id}/status/", {"status": "DELIVERED"})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.order.refresh_from_db()
        self.assertEqual(self.order.status, Order.STATUS_CONFIRMED)

    def test_customer_cannot_change_status(self):
        self.client.force_authenticate(self.customer)
        response = self.client.patch(
            f"/api/orders/{self.order.id}/status/", {"status": "IN_PRODUCTION"}
        )
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)


class OrderPaymentStatusVisibilityTests(APITestCase):
    def setUp(self):
        self.customer = create_user("ocust2")
        self.sales = create_user("osales2", role="sales_executive")
        rfq = RFQ.objects.create(customer=self.customer, delivery_location="Shimla")
        quotation = Quotation.objects.create(rfq=rfq, version=1, total_amount=Decimal("1800.00"))
        self.order = Order.objects.create(
            quotation=quotation, customer=self.customer, delivery_location="Shimla"
        )

    def test_customer_detail_excludes_payment_status(self):
        self.client.force_authenticate(self.customer)
        response = self.client.get(f"/api/orders/{self.order.id}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertNotIn("payment_status", response.json())

    def test_staff_detail_includes_payment_status(self):
        self.client.force_authenticate(self.sales)
        response = self.client.get(f"/api/orders/{self.order.id}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("payment_status", response.json())

    def test_customer_cannot_update_payment_status(self):
        self.client.force_authenticate(self.customer)
        response = self.client.patch(
            f"/api/orders/{self.order.id}/payment-status/", {"payment_status": "ADVANCE_RECEIVED"}
        )
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
