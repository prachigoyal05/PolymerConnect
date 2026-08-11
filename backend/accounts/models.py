from django.contrib.auth.models import User
from django.db import models

from core.models import TimeStampedModel


class Profile(TimeStampedModel):
    ROLE_CHOICES = [
        ("customer", "Customer"),
        ("sales_executive", "Sales Executive"),
        ("admin", "Admin"),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default="customer")
    phone = models.CharField(max_length=20, blank=True)
    company_name = models.CharField(max_length=200, blank=True)

    def __str__(self):
        return f"{self.user.username} ({self.role})"
