#!/usr/bin/env bash
# Deploy this project to Vercel from this directory.
#
#   VERCEL_TOKEN=... DATABASE_URL=... SECRET_KEY=... ./deploy.sh
#
# Static files are collected into public/static, which Vercel serves as-is and
# WhiteNoise falls back to inside the function bundle.
set -euo pipefail

: "${VERCEL_TOKEN:?set VERCEL_TOKEN}"
: "${DATABASE_URL:?set DATABASE_URL}"

DJANGO_SETTINGS_MODULE=doctor_booking_system.settings.production \
SECRET_KEY="${SECRET_KEY:-deploy-time-only}" \
ALLOWED_HOSTS="${ALLOWED_HOSTS:-localhost}" \
python3 manage.py collectstatic --noinput >/dev/null

npx --yes vercel@latest deploy --prod --yes --token "$VERCEL_TOKEN" "$@"
