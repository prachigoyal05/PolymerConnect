from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth.models import User

from .serializers import RegisterSerializer, RoleTokenObtainPairSerializer


class RegisterAPIView(generics.CreateAPIView):

    queryset = User.objects.all()

    serializer_class = RegisterSerializer

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "register"


class RoleTokenObtainPairView(TokenObtainPairView):
    serializer_class = RoleTokenObtainPairSerializer

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "login"


class ProfileAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = request.user.profile

        return Response({
            "id": request.user.id,
            "username": request.user.username,
            "email": request.user.email,
            "role": profile.role,
            "phone": profile.phone,
            "company_name": profile.company_name,
        })

    def patch(self, request):
        profile = request.user.profile

        for field in ("phone", "company_name"):
            if field in request.data:
                setattr(profile, field, request.data[field])
        profile.save()

        return self.get(request)
