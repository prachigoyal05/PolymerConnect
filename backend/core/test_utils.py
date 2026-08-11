from django.contrib.auth.models import User
from django.core.files.uploadedfile import SimpleUploadedFile

# A minimal valid 1x1 GIF, used so Product.image (a required field) can be
# populated in tests without needing a real image file on disk.
_TINY_GIF = (
    b"GIF87a\x01\x00\x01\x00\x80\x01\x00\x00\x00\x00ccc,\x00"
    b"\x00\x00\x00\x01\x00\x01\x00\x00\x02\x02D\x01\x00;"
)


def create_user(username, role="customer", password="testpass123"):
    user, _ = User.objects.get_or_create(
        username=username, defaults={"email": f"{username}@example.com"}
    )
    user.set_password(password)
    user.save()
    if role != "customer":
        user.profile.role = role
        user.profile.save()
    return user


def create_category(name="Tank"):
    from products.models import Category

    category, _ = Category.objects.get_or_create(name=name, defaults={"slug": name.lower()})
    return category


def create_product(name="Test Tank", category=None, **kwargs):
    from products.models import Product

    return Product.objects.create(
        name=name,
        category=category or create_category(),
        image=SimpleUploadedFile("test.gif", _TINY_GIF, content_type="image/gif"),
        **kwargs,
    )
