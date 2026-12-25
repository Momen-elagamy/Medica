"""Serverless entry point.

Vercel runs the ``app`` callable in this file for every request; the rewrite
in ``vercel.json`` sends the whole site here, and Django's own URLconf then
routes it. The local development server and the Docker image keep using
``manage.py`` and ``doctor_booking_system/wsgi.py``.
"""
import os
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "doctor_booking_system.settings.production")

from django.core.wsgi import get_wsgi_application  # noqa: E402

app = get_wsgi_application()
