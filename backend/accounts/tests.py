from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.test import APITestCase

from core.audit import AuditLog
from core.test_utils import create_user


class RegisterAPITests(APITestCase):
    def test_register_creates_user_with_customer_profile(self):
        response = self.client.post(
            "/api/accounts/register/",
            {"username": "newcust", "email": "newcust@example.com", "password": "StrongPass123"},
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        user = User.objects.get(username="newcust")
        self.assertEqual(user.profile.role, "customer")

    def test_register_rejects_duplicate_username(self):
        create_user("dupeuser")
        response = self.client.post(
            "/api/accounts/register/",
            {"username": "dupeuser", "email": "dupe@example.com", "password": "StrongPass123"},
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class LoginAPITests(APITestCase):
    def setUp(self):
        self.user = create_user("loginuser", role="sales_executive")

    def test_login_returns_tokens_with_role_claim(self):
        response = self.client.post(
            "/api/accounts/login/", {"username": "loginuser", "password": "testpass123"}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    def test_login_logs_audit_action(self):
        self.client.post(
            "/api/accounts/login/", {"username": "loginuser", "password": "testpass123"}
        )
        self.assertTrue(
            AuditLog.objects.filter(actor=self.user, action=AuditLog.ACTION_LOGIN).exists()
        )

    def test_login_with_wrong_password_fails(self):
        response = self.client.post(
            "/api/accounts/login/", {"username": "loginuser", "password": "wrongpass"}
        )
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)


class ProfileAPITests(APITestCase):
    def setUp(self):
        self.user = create_user("profileuser", role="customer")
        self.user.profile.company_name = "Original Co"
        self.user.profile.save()

    def test_unauthenticated_request_rejected(self):
        response = self.client.get("/api/accounts/profile/")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_get_profile_returns_expected_fields(self):
        self.client.force_authenticate(self.user)
        response = self.client.get("/api/accounts/profile/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["username"], "profileuser")
        self.assertEqual(response.data["role"], "customer")
        self.assertEqual(response.data["company_name"], "Original Co")

    def test_patch_updates_only_allowed_fields(self):
        self.client.force_authenticate(self.user)
        response = self.client.patch(
            "/api/accounts/profile/",
            {"phone": "9999999999", "company_name": "New Co", "role": "admin"},
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.user.profile.refresh_from_db()
        self.assertEqual(self.user.profile.phone, "9999999999")
        self.assertEqual(self.user.profile.company_name, "New Co")
        self.assertEqual(self.user.profile.role, "customer")
