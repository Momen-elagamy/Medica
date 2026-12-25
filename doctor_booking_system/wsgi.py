"""WSGI entry point (gunicorn, nginx, most PaaS runtimes)."""
import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault(
    "DJANGO_SETTINGS_MODULE", "doctor_booking_system.settings.production"
)

application = get_wsgi_application()
