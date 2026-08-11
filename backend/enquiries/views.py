from rest_framework import generics
from rest_framework.throttling import ScopedRateThrottle

from .models import Enquiry
from .serializers import EnquirySerializer


class EnquiryCreateAPIView(generics.CreateAPIView):

    queryset = Enquiry.objects.all()

    serializer_class = EnquirySerializer

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "enquiry"
