# Medica

> **Live demo:** <https://medica-demo-roan.vercel.app>

Work in progress: a multilingual (English and Arabic) medical appointment booking system built with Django.

> **Repository status:** this repository does not contain the runnable Django project. There is no `manage.py`, settings module or models. The `doctor_booking_system/` entry is an empty submodule pointer, so the main project source was not pushed here. Because of that, none of the features below can be verified from this repository, and the project cannot be run or tested from it.

## What this repository contains

| Path | Contents |
|---|---|
| `templates/` | Base layout, navbar, footer, welcome page and reusable components (alert, button, card, form) |
| `static/` | CSS and JavaScript, including translation strings |
| `locale/` | English and Arabic translation files |
| `api/` | Serializers, views and URL routes for a REST API |
| `Dockerfile`, `docker-compose.yml`, `docker-compose.prod.yml`, `nginx.conf` | Container and web server configuration |
| `requirements.txt`, `package.json`, `tailwind.config.js` | Python and frontend dependencies |
| `Makefile` | Shortcuts for install, migrate, run and test |

## Intended scope

These come from the dependencies and configuration files, not from implemented code in this repository:

- Hospital and doctor listings and appointment booking
- English and Arabic interface with RTL support
- Social login and email verification (django-allauth)
- Stripe payments
- Celery and Redis background tasks (Celery and Redis are in `requirements.txt` and `docker-compose.yml`)
- Tailwind CSS interface

## Tech stack (from `requirements.txt`, `package.json` and Docker files)

Django 4.2.7, Django REST Framework, django-allauth, Stripe, Celery, Redis, PostgreSQL 15 (Docker), Gunicorn, WhiteNoise, Tailwind CSS 3, Python 3.11 (Dockerfile).

## Dependencies

```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Known issue: `requirements.txt` lists `django-decouple==3.8`, which does not exist on PyPI, so this command fails. Removing that line or replacing it with `python-decouple` fixes the install (checked on Python 3.10). Nothing in this repository imports `decouple`.

Frontend tooling: `npm install`, then `npm run build` to compile Tailwind CSS. Not checked.

## Configuration

There are no settings files here, so which environment variables the application reads cannot be confirmed. `docker-compose.yml` sets `DJANGO_SETTINGS_MODULE`, `DEBUG`, `DB_HOST` and `REDIS_URL` for the app containers, and `POSTGRES_DB`, `POSTGRES_USER` and `POSTGRES_PASSWORD` for the database container.

## Running and testing

Not available from this repository until the main Django project is added.
