from django.core.management.base import BaseCommand
from django.utils import timezone

from core.emails import send_followup_reminder_email
from rfq.models import RFQNote


class Command(BaseCommand):
    help = "Send reminder emails for RFQ notes with a follow-up date of today. Run via cron/Task Scheduler."

    def handle(self, *args, **options):
        today = timezone.localdate()
        notes = RFQNote.objects.filter(is_follow_up=True, follow_up_date=today)

        count = 0
        for note in notes:
            send_followup_reminder_email(note)
            count += 1

        self.stdout.write(self.style.SUCCESS(f"Sent {count} follow-up reminder email(s)."))
