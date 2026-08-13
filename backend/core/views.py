from rest_framework import generics

from .models import AuditLog
from .permissions import IsSalesOrAdmin
from .serializers import AuditLogSerializer


class AuditLogListAPIView(generics.ListAPIView):

    queryset = AuditLog.objects.select_related("actor").all()

    serializer_class = AuditLogSerializer

    permission_classes = [IsSalesOrAdmin]
