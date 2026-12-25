"""Pages for the parts of the product that this repository does not implement.

The navbar and footer link to profile, appointments, payments, notifications and
support. Those apps are not in this repository, so their URLs render a short
page that says so instead of breaking the layout with a reverse() error.
"""
from django.shortcuts import render
from django.utils.translation import gettext as _


def not_in_demo(request, feature):
    return render(
        request,
        "portal/not_in_demo.html",
        {"feature": feature, "title": _(feature)},
    )
