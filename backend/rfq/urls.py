from django.urls import path

from .views import (
    RFQAssignAPIView,
    RFQCreateAPIView,
    RFQDetailAPIView,
    RFQListAPIView,
    RFQNoteListCreateAPIView,
    RFQStatusUpdateAPIView,
)

urlpatterns = [
    path("", RFQListAPIView.as_view(), name="rfq-list"),
    path("submit/", RFQCreateAPIView.as_view(), name="rfq-submit"),
    path("<int:pk>/", RFQDetailAPIView.as_view(), name="rfq-detail"),
    path("<int:pk>/status/", RFQStatusUpdateAPIView.as_view(), name="rfq-status"),
    path("<int:pk>/assign/", RFQAssignAPIView.as_view(), name="rfq-assign"),
    path("<int:pk>/notes/", RFQNoteListCreateAPIView.as_view(), name="rfq-notes"),
]
