from django.urls import path

from doctor_booking_system.placeholder_views import not_in_demo

from . import views

app_name = "doctors"

urlpatterns = [
    path("", views.doctor_list, name="doctor_list"),
    path("<int:pk>/", views.doctor_detail, name="doctor_detail"),
    # The navbar links here once a user is signed in; appointments belong to an
    # app this repository does not contain, so the link explains that instead of
    # raising NoReverseMatch (which took every public page down for a signed-in
    # visitor).
    path(
        "my-appointments/",
        not_in_demo,
        {"feature": "My appointments"},
        name="my_appointments",
    ),
]
