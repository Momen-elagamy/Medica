"""Root URL configuration.

The browsable site is language-prefixed (``/en/``, ``/ar/``) because the
language button in ``static/js/app.js`` switches languages by rewriting that
prefix. The API and the admin stay outside the prefix.
"""
from django.conf import settings
from django.conf.urls.i18n import i18n_patterns
from django.conf.urls.static import static
from django.contrib import admin
from django.contrib.auth import views as auth_views
from django.urls import include, path, re_path

from doctor_booking_system.placeholder_views import not_in_demo
from hospitals import views as hospital_views

# URLs the navbar and footer already point at, for apps this repository does
# not contain. Declared once here so the templates keep working unchanged.
users_patterns = [
    path("profile/", not_in_demo, {"feature": "Profile"}, name="profile"),
    path("profile/edit/", not_in_demo, {"feature": "Edit profile"}, name="account_update"),
    path("medical-files/", not_in_demo, {"feature": "Medical files"}, name="medical_files"),
    path("settings/", not_in_demo, {"feature": "Settings"}, name="settings"),
    path("settings/email/", not_in_demo, {"feature": "Email settings"}, name="email_settings"),
    path("support/", not_in_demo, {"feature": "Support"}, name="support_tickets"),
]

payments_patterns = [
    path("history/", not_in_demo, {"feature": "Payment history"}, name="payment_history"),
]

notifications_patterns = [
    path("", not_in_demo, {"feature": "Notifications"}, name="notification_list"),
]

authentication_patterns = [
    path("login/", auth_views.LoginView.as_view(template_name="portal/login.html"), name="login"),
]

api_patterns = [path("api/", include("api.urls"))]

urlpatterns = [
    path("admin/", admin.site.urls),
    path("i18n/", include("django.conf.urls.i18n")),
    # Declared before the contrib include: otherwise the default auth views win
    # and ask for registration/login.html, which this project does not ship.
    path(
        "accounts/login/",
        auth_views.LoginView.as_view(
            template_name="portal/login.html", redirect_authenticated_user=True
        ),
        name="account_login",
    ),
    path("accounts/logout/", auth_views.LogoutView.as_view(next_page="/"), name="account_logout"),
    path("accounts/signup/", not_in_demo, {"feature": "Registration"}, name="account_signup"),
    path("accounts/", include("django.contrib.auth.urls")),
    path("users/", include((users_patterns, "users"))),
    path("payments/", include((payments_patterns, "payments"))),
    path("notifications/", include((notifications_patterns, "notifications"))),
    path("authentication/", include((authentication_patterns, "authentication"))),
    path("", include(api_patterns)),
]

urlpatterns += i18n_patterns(
    path("", hospital_views.home, name="welcome"),
    path("hospitals/", include("hospitals.urls")),
    path("doctors/", include("doctors.urls")),
    prefix_default_language=True,
)

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
