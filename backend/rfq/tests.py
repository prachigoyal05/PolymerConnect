from django.core.exceptions import ValidationError
from rest_framework import status
from rest_framework.test import APITestCase

from cart.models import Cart, CartItem
from core.test_utils import create_product, create_user

from .models import RFQ, RFQStatusHistory
from .services import transition_rfq_status


class TransitionRfqStatusTests(APITestCase):
    """Unit tests for the transition map service, independent of the API."""

    def setUp(self):
        self.customer = create_user("customer1")
        self.sales = create_user("sales1", role="sales_executive")
        self.rfq = RFQ.objects.create(customer=self.customer, delivery_location="Shimla")

    def test_valid_transition_updates_status_and_logs_history(self):
        transition_rfq_status(self.rfq, RFQ.STATUS_IN_REVIEW, self.sales, note="looking into it")

        self.rfq.refresh_from_db()
        self.assertEqual(self.rfq.status, RFQ.STATUS_IN_REVIEW)

        history = RFQStatusHistory.objects.get(rfq=self.rfq)
        self.assertEqual(history.old_status, RFQ.STATUS_NEW)
        self.assertEqual(history.new_status, RFQ.STATUS_IN_REVIEW)
        self.assertEqual(history.changed_by, self.sales)
        self.assertEqual(history.note, "looking into it")

    def test_invalid_transition_is_rejected_and_leaves_status_unchanged(self):
        with self.assertRaises(ValidationError):
            transition_rfq_status(self.rfq, RFQ.STATUS_ACCEPTED, self.sales)

        self.rfq.refresh_from_db()
        self.assertEqual(self.rfq.status, RFQ.STATUS_NEW)
        self.assertFalse(RFQStatusHistory.objects.filter(rfq=self.rfq).exists())

    def test_closed_status_has_no_further_transitions(self):
        self.rfq.status = RFQ.STATUS_CLOSED
        self.rfq.save()

        with self.assertRaises(ValidationError):
            transition_rfq_status(self.rfq, RFQ.STATUS_NEW, self.sales)


class RfqSubmitAPITests(APITestCase):
    def setUp(self):
        self.customer = create_user("customer2")
        self.product = create_product()

    def test_submit_with_empty_cart_returns_400(self):
        self.client.force_authenticate(self.customer)
        response = self.client.post("/api/rfq/submit/", {"delivery_location": "Shimla"})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_submit_creates_rfq_and_clears_cart(self):
        cart = Cart.objects.create(user=self.customer)
        CartItem.objects.create(cart=cart, product=self.product, quantity=3)

        self.client.force_authenticate(self.customer)
        response = self.client.post(
            "/api/rfq/submit/",
            {"delivery_location": "Shimla", "company_name": "Acme"},
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        rfq = RFQ.objects.get(customer=self.customer)
        self.assertEqual(rfq.items.count(), 1)
        self.assertEqual(rfq.items.first().quantity, 3)
        self.assertEqual(cart.items.count(), 0)


class RfqPermissionTests(APITestCase):
    def setUp(self):
        self.customer_a = create_user("customer_a")
        self.customer_b = create_user("customer_b")
        self.sales = create_user("sales2", role="sales_executive")
        self.rfq = RFQ.objects.create(customer=self.customer_a, delivery_location="Shimla")

    def test_other_customer_cannot_view_rfq(self):
        self.client.force_authenticate(self.customer_b)
        response = self.client.get(f"/api/rfq/{self.rfq.id}/")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_customer_cannot_change_status(self):
        self.client.force_authenticate(self.customer_a)
        response = self.client.patch(f"/api/rfq/{self.rfq.id}/status/", {"status": "In Review"})
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_customer_detail_does_not_include_internal_notes(self):
        self.client.force_authenticate(self.customer_a)
        response = self.client.get(f"/api/rfq/{self.rfq.id}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertNotIn("notes", response.json())

    def test_sales_sees_unassigned_and_own_assigned_rfqs_only(self):
        RFQ.objects.create(customer=self.customer_b, delivery_location="Solan", assigned_to=self.sales)
        other_sales = create_user("sales3", role="sales_executive")
        RFQ.objects.create(customer=self.customer_b, delivery_location="Kasauli", assigned_to=other_sales)

        self.client.force_authenticate(self.sales)
        response = self.client.get("/api/rfq/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # unassigned (self.rfq) + assigned-to-self, but not the one assigned to other_sales
        self.assertEqual(response.json()["count"], 2)
