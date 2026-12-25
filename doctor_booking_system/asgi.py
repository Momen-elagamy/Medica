"""ASGI entry point (uvicorn, daphne, or a serverless ASGI runtime)."""
import os

from django.core.asgi import get_asgi_application

os.environ.setdefault(
    "DJANGO_SETTINGS_MODULE", "doctor_booking_system.settings.production"
)

application = get_asgi_application()
