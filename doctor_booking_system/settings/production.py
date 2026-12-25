"""Production settings.

Everything that matters here is driven by environment variables so the same
image runs behind nginx in Docker or on a managed platform:

    SECRET_KEY, DEBUG=False, ALLOWED_HOSTS, DATABASE_URL (or DB_* variables),
    CSRF_TRUSTED_ORIGINS
"""
from pathlib import Path

from .base import *  # noqa: F401,F403
from .base import BASE_DIR, STORAGES, env, env_bool, env_list

DEBUG = env_bool("DEBUG", False)

ALLOWED_HOSTS = env_list("ALLOWED_HOSTS", [])

CSRF_TRUSTED_ORIGINS = env_list("CSRF_TRUSTED_ORIGINS", [])

# Vercel exposes the deployment's own host as VERCEL_URL, and preview URLs use
# the .vercel.app domain. Trusting both here means a deployment does not fail
# with "Bad Request (400)" just because ALLOWED_HOSTS was not set by hand.
_vercel_host = env("VERCEL_URL")
if _vercel_host:
    if _vercel_host not in ALLOWED_HOSTS:
        ALLOWED_HOSTS.append(_vercel_host)
    _vercel_origin = f"https://{_vercel_host}"
    if _vercel_origin not in CSRF_TRUSTED_ORIGINS:
        CSRF_TRUSTED_ORIGINS.append(_vercel_origin)
if not any(host.endswith(".vercel.app") for host in ALLOWED_HOSTS):
    ALLOWED_HOSTS.append(".vercel.app")

# Behind nginx / a platform proxy the request arrives over http with a
# forwarded header; trust it so Django knows the original scheme.
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")

SESSION_COOKIE_SECURE = env_bool("SESSION_COOKIE_SECURE", True)
CSRF_COOKIE_SECURE = env_bool("CSRF_COOKIE_SECURE", True)

SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_REFERRER_POLICY = "same-origin"
X_FRAME_OPTIONS = "SAMEORIGIN"

# HSTS on by default for the deployed demo, but without includeSubDomains or
# preload: those commit every subdomain of the host, and this runs on a shared
# *.vercel.app name. SECURE_HSTS=0 turns it off if a custom domain ever needs it.
if env_bool("SECURE_HSTS", True):
    SECURE_HSTS_SECONDS = 31536000
    SECURE_HSTS_INCLUDE_SUBDOMAINS = False
    SECURE_HSTS_PRELOAD = False

EMAIL_BACKEND = env(
    "EMAIL_BACKEND", "django.core.mail.backends.console.EmailBackend"
)

# --------------------------------------------------------------------------
# Static files
# --------------------------------------------------------------------------
# Some hosts serve a ``public/`` directory as-is (Vercel does). Pointing
# STATIC_ROOT there means ``collectstatic`` writes the files the platform
# serves, and WhiteNoise covers the same files when the request reaches Django.
STATIC_ROOT = Path(env("STATIC_ROOT", BASE_DIR / "public" / "static"))

STORAGES = {
    **STORAGES,
    "staticfiles": {"BACKEND": "whitenoise.storage.CompressedStaticFilesStorage"},
}
