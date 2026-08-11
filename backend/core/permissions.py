from rest_framework.permissions import BasePermission


def _role(request):
    profile = getattr(request.user, "profile", None)
    return getattr(profile, "role", None)


class IsAdminRole(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and _role(request) == "admin")


class IsSalesExecutive(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user and request.user.is_authenticated and _role(request) == "sales_executive"
        )


class IsCustomer(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user and request.user.is_authenticated and _role(request) == "customer"
        )


class IsSalesOrAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and _role(request) in ("sales_executive", "admin")
        )
