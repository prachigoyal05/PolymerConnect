from decimal import Decimal

from rest_framework import status
from rest_framework.test import APITestCase

from core.test_utils import create_product, create_user
from orders.models import Order
from rfq.models import RFQ

from .models import Quotation


class QuotationCreateTests(APITestCase):
    def setUp(self):
        self.customer = create_user("qcust1")
        self.sales = create_user("qsales1", role="sales_executive")
        self.product = create_product()
        self.rfq = RFQ.objects.create(customer=self.customer, delivery_location="Shimla")

    def test_customer_cannot_create_quotation(self):
        self.client.force_authenticate(self.customer)
        response = self.client.post(
            f"/api/quotations/rfq/{self.rfq.id}/",
            {"items": [{"product_id": self.product.id, "quantity": 2, "unit_price": "1800.00"}]},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_sales_can_create_quotation_with_correct_total(self):
        self.client.force_authenticate(self.sales)
        response = self.client.post(
            f"/api/quotations/rfq/{self.rfq.id}/",
            {"items": [{"product_id": self.product.id, "quantity": 3, "unit_price": "1800.00"}]},
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        quotation = Quotation.objects.get(rfq=self.rfq)
        self.assertEqual(quotation.total_amount, Decimal("5400.00"))
        self.assertEqual(quotation.status, Quotation.STATUS_DRAFT)


class QuotationSendAcceptTests(APITestCase):
    def setUp(self):
        self.customer = create_user("qcust2")
        self.sales = create_user("qsales2", role="sales_executive")
        self.product = create_product()
        self.rfq = RFQ.objects.create(customer=self.customer, delivery_location="Shimla")
        self.quotation = Quotation.objects.create(
            rfq=self.rfq, version=1, prepared_by=self.sales, total_amount=Decimal("1800.00")
        )

    def test_cannot_send_while_rfq_status_disallows_it(self):
        # RFQ is still "New" — the transition map requires "In Review" first.
        self.client.force_authenticate(self.sales)
        response = self.client.post(f"/api/quotations/{self.quotation.id}/send/")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_send_after_in_review_succeeds_and_generates_pdf(self):
        self.rfq.status = RFQ.STATUS_IN_REVIEW
        self.rfq.save()

        self.client.force_authenticate(self.sales)
        response = self.client.post(f"/api/quotations/{self.quotation.id}/send/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.quotation.refresh_from_db()
        self.rfq.refresh_from_db()
        self.assertEqual(self.quotation.status, Quotation.STATUS_SENT)
        self.assertTrue(self.quotation.pdf.name)
        self.assertEqual(self.rfq.status, RFQ.STATUS_QUOTATION_SENT)

    def test_accept_creates_order_and_only_owning_customer_can_accept(self):
        self.rfq.status = RFQ.STATUS_QUOTATION_SENT
        self.rfq.save()
        self.quotation.status = Quotation.STATUS_SENT
        self.quotation.save()

        other_customer = create_user("qcust3")
        self.client.force_authenticate(other_customer)
        response = self.client.post(f"/api/quotations/{self.quotation.id}/accept/")
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

        self.client.force_authenticate(self.customer)
        response = self.client.post(f"/api/quotations/{self.quotation.id}/accept/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(Order.objects.filter(quotation=self.quotation).exists())
