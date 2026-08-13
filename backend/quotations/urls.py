from django.urls import path

from .views import (
    QuotationAcceptAPIView,
    QuotationDetailAPIView,
    QuotationListAPIView,
    QuotationListCreateAPIView,
    QuotationPDFDownloadAPIView,
    QuotationRejectAPIView,
    QuotationSendAPIView,
)

urlpatterns = [
    path("", QuotationListAPIView.as_view(), name="quotation-list"),
    path("rfq/<int:rfq_id>/", QuotationListCreateAPIView.as_view(), name="quotation-list-create"),
    path("<int:pk>/", QuotationDetailAPIView.as_view(), name="quotation-detail"),
    path("<int:pk>/send/", QuotationSendAPIView.as_view(), name="quotation-send"),
    path("<int:pk>/accept/", QuotationAcceptAPIView.as_view(), name="quotation-accept"),
    path("<int:pk>/reject/", QuotationRejectAPIView.as_view(), name="quotation-reject"),
    path("<int:pk>/pdf/", QuotationPDFDownloadAPIView.as_view(), name="quotation-pdf"),
]
