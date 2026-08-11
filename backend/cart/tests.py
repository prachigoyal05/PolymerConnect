from rest_framework import status
from rest_framework.test import APITestCase

from core.test_utils import create_product, create_user

from .models import Cart, CartItem


class CartDetailAPITests(APITestCase):
    def setUp(self):
        self.user = create_user("cartuser1")
        self.product = create_product("Cart Tank")

    def test_unauthenticated_access_rejected(self):
        response = self.client.get("/api/cart/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_get_cart_creates_cart_if_not_exists(self):
        self.assertFalse(Cart.objects.filter(user=self.user).exists())
        self.client.force_authenticate(self.user)
        response = self.client.get("/api/cart/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(Cart.objects.filter(user=self.user).exists())
        self.assertEqual(response.data["items"], [])


class CartItemAPITests(APITestCase):
    def setUp(self):
        self.user = create_user("cartuser2")
        self.product = create_product("Cart Tank 2")
        self.client.force_authenticate(self.user)

    def test_add_item_creates_cart_item(self):
        response = self.client.post(
            "/api/cart/items/", {"product_id": self.product.id, "quantity": 2}
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(CartItem.objects.get(product=self.product).quantity, 2)

    def test_adding_same_product_twice_increments_quantity(self):
        self.client.post("/api/cart/items/", {"product_id": self.product.id, "quantity": 2})
        self.client.post("/api/cart/items/", {"product_id": self.product.id, "quantity": 3})
        item = CartItem.objects.get(product=self.product)
        self.assertEqual(item.quantity, 5)
        self.assertEqual(CartItem.objects.filter(product=self.product).count(), 1)

    def test_add_item_with_zero_quantity_rejected(self):
        response = self.client.post(
            "/api/cart/items/", {"product_id": self.product.id, "quantity": 0}
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_patch_updates_item_quantity(self):
        add_response = self.client.post(
            "/api/cart/items/", {"product_id": self.product.id, "quantity": 1}
        )
        item_id = add_response.data["items"][0]["id"]
        response = self.client.patch(f"/api/cart/items/{item_id}/", {"quantity": 7})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(CartItem.objects.get(pk=item_id).quantity, 7)

    def test_patch_with_invalid_quantity_rejected(self):
        add_response = self.client.post(
            "/api/cart/items/", {"product_id": self.product.id, "quantity": 1}
        )
        item_id = add_response.data["items"][0]["id"]
        response = self.client.patch(f"/api/cart/items/{item_id}/", {"quantity": 0})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_delete_item_removes_it(self):
        add_response = self.client.post(
            "/api/cart/items/", {"product_id": self.product.id, "quantity": 1}
        )
        item_id = add_response.data["items"][0]["id"]
        response = self.client.delete(f"/api/cart/items/{item_id}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse(CartItem.objects.filter(pk=item_id).exists())

    def test_clear_removes_all_items(self):
        self.client.post("/api/cart/items/", {"product_id": self.product.id, "quantity": 1})
        response = self.client.delete("/api/cart/clear/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(CartItem.objects.filter(cart__user=self.user).count(), 0)


class CartCrossUserIsolationTests(APITestCase):
    def setUp(self):
        self.owner = create_user("cartowner")
        self.other = create_user("cartintruder")
        self.product = create_product("Isolation Tank")

        self.client.force_authenticate(self.owner)
        add_response = self.client.post(
            "/api/cart/items/", {"product_id": self.product.id, "quantity": 1}
        )
        self.item_id = add_response.data["items"][0]["id"]

    def test_other_user_cannot_patch_item(self):
        self.client.force_authenticate(self.other)
        response = self.client.patch(f"/api/cart/items/{self.item_id}/", {"quantity": 5})
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_other_user_cannot_delete_item(self):
        self.client.force_authenticate(self.other)
        response = self.client.delete(f"/api/cart/items/{self.item_id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.assertTrue(CartItem.objects.filter(pk=self.item_id).exists())
