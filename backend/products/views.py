from rest_framework import generics

from .filters import ProductFilter
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer


class ProductListAPIView(generics.ListAPIView):

    queryset = Product.objects.select_related("category").all()

    serializer_class = ProductSerializer

    filterset_class = ProductFilter

    search_fields = ("name", "description", "capacity", "color", "brand")


class ProductDetailAPIView(generics.RetrieveAPIView):

    queryset = Product.objects.select_related("category").all()

    serializer_class = ProductSerializer


class CategoryListAPIView(generics.ListAPIView):

    queryset = Category.objects.all()

    serializer_class = CategorySerializer

    pagination_class = None
