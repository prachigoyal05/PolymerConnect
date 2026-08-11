from django.db import models

from core.models import TimeStampedModel


class Category(TimeStampedModel):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=110, unique=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="categories/", blank=True, null=True)

    class Meta:
        verbose_name_plural = "Categories"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Product(models.Model):
    WEIGHT_CHOICES = [
        ("Light", "Light"),
        ("Heavy", "Heavy"),
    ]

    BRAND_CHOICES = [
        ("Snowtex", "Snowtex"),
        ("Jindal", "Jindal"),
    ]

    name = models.CharField(max_length=200)

    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="products",
    )

    capacity = models.CharField(
        max_length=20,
        blank=True,
        null=True
    )

    weight = models.CharField(
        max_length=20,
        choices=WEIGHT_CHOICES,
        blank=True,
        null=True
    )

    brand = models.CharField(
        max_length=20,
        choices=BRAND_CHOICES,
        blank=True,
        null=True
    )

    color = models.CharField(
        max_length=50,
        blank=True,
        null=True
    )

    image = models.ImageField(
        upload_to="products/"
    )

    description = models.TextField(
        blank=True
    )

    brochure = models.FileField(
        upload_to="brochures/",
        blank=True,
        null=True,
        help_text="Downloadable spec sheet / brochure PDF"
    )

    is_available = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return self.name
