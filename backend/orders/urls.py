from django.urls import path

from .views import (
    OrderDetailAPIView,
    OrderListAPIView,
    OrderPaymentStatusUpdateAPIView,
    OrderStatusUpdateAPIView,
)

urlpatterns = [
    path("", OrderListAPIView.as_view(), name="order-list"),
    path("<int:pk>/", OrderDetailAPIView.as_view(), name="order-detail"),
    path("<int:pk>/status/", OrderStatusUpdateAPIView.as_view(), name="order-status"),
    path("<int:pk>/payment-status/", OrderPaymentStatusUpdateAPIView.as_view(), name="order-payment-status"),
]
