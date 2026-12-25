# Medica

Work in progress: a multilingual (English and Arabic) medical appointment booking system built with Django.

> **Repository status:** the Django project scaffolding that was missing is now
> in this repository: `manage.py`, `doctor_booking_system/` (settings, URLs, WSGI
> and ASGI entry points), the `hospitals` and `doctors` models with their
> migrations, admin registrations, the server-rendered pages under
> `templates/portal/`, and a `seed_demo` management command that fills the
> database with the demo dataset. The original API code in `api/` is unchanged.

## Running it

```bash
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
export SECRET_KEY=dev-only-change-me     # Windows: set SECRET_KEY=dev-only-change-me
python manage.py migrate
python manage.py seed_demo        # 8 hospitals, 25 doctors, 10 departments
python manage.py runserver
```

Then open <http://127.0.0.1:8000/> for the site and <http://127.0.0.1:8000/api/>
for the API. The site is bilingual: the EN / ع switch in the header posts to
Django's `set_language` view, and every model field has an Arabic counterpart.

Database: SQLite by default. Set `DATABASE_URL` (or `DB_NAME`, `DB_USER`,
`DB_PASSWORD`, `DB_HOST`, `DB_PORT`) to run on PostgreSQL; the demo deployment
uses a hosted PostgreSQL instance.

`SECRET_KEY` is read from the environment in every environment, so the export
above is required before any `manage.py` command; `development.py` adds
`DEBUG=True` and relaxed hosts on top of it.

Settings live in `doctor_booking_system/settings/`: `base.py` (shared),
`development.py` (the default for `manage.py`) and `production.py` (reads
`SECRET_KEY`, `ALLOWED_HOSTS`, `DATABASE_URL`, `CSRF_TRUSTED_ORIGINS` from the
environment).

## API

| Endpoint | What it does |
|---|---|
| `GET /api/hospitals/` | list; `?search=`, `?departments=`, `?rating=`, `?ordering=name\|rating\|created_at` |
| `GET /api/hospitals/<id>/` | detail, with its doctors nested |
| `GET /api/hospitals/<id>/doctors/` | doctors of one hospital |
| `GET /api/hospitals/top_rated/` | hospitals rated 4.0 and above |
| `GET /api/doctors/` | list; `?search=`, `?hospital=`, `?departments=`, `?experience_years=`, `?consultation_fee=`, `?ordering=` |
| `GET /api/doctors/<id>/` | detail, with biography and languages |
| `GET /api/doctors/specialists/?specialization=cardio` | filter by specialization |
| `GET /api/doctors/top_rated/` | doctors rated 4.0 and above |
| `GET /api/departments/` and `/api/departments/<id>/doctors/` | departments and their doctors |
| `GET /api/docs/` | DRF's browsable API documentation |

## Deployment

`deploy.sh` collects static files and deploys the directory to Vercel, where
`api/index.py` exposes the WSGI app and `vercel.json` rewrites every request to
it. The Docker path in `Dockerfile` and `docker-compose.prod.yml` is unchanged.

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
