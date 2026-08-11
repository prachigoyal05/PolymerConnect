from .models import AuditLog


def log_action(actor, action, target=None, description=""):
    AuditLog.objects.create(
        actor=actor,
        action=action,
        target_model=target.__class__.__name__ if target is not None else "",
        target_id=str(target.pk) if target is not None else "",
        description=description,
    )
