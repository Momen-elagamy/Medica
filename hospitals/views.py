"""Server-rendered pages for hospitals (the browsable front end).

The JSON API lives in ``api/``; these views exist so a visitor without a REST
client can still browse the same data.
"""
from django.db.models import Count, Min, Q
from django.shortcuts import get_object_or_404, render

from doctors.models import Doctor

from .models import Department, Hospital

SORT_OPTIONS = {
    "rating": ("-rating", "name"),
    "name": ("name",),
    "newest": ("-created_at",),
}
DEFAULT_SORT = "rating"


def _search_hospitals(request):
    hospitals = (
        Hospital.objects.prefetch_related("departments")
        .annotate(
            doctor_count=Count("doctors", distinct=True),
            min_fee=Min("doctors__consultation_fee"),
        )
    )

    query = request.GET.get("q", "").strip()
    if query:
        hospitals = hospitals.filter(
            Q(name__icontains=query)
            | Q(name_ar__icontains=query)
            | Q(description__icontains=query)
            | Q(description_ar__icontains=query)
            | Q(address__icontains=query)
            | Q(address_ar__icontains=query)
        )

    department = request.GET.get("department", "").strip()
    if department.isdigit():
        hospitals = hospitals.filter(departments__id=int(department))

    min_rating = request.GET.get("min_rating", "").strip()
    if min_rating:
        try:
            hospitals = hospitals.filter(rating__gte=float(min_rating))
        except ValueError:
            min_rating = ""

    sort = request.GET.get("sort", DEFAULT_SORT)
    if sort not in SORT_OPTIONS:
        sort = DEFAULT_SORT
    hospitals = hospitals.order_by(*SORT_OPTIONS[sort]).distinct()

    return hospitals, {"q": query, "department": department, "min_rating": min_rating, "sort": sort}


def _department_filters(request, selected):
    """Build the filter chips, keeping the other query parameters intact."""
    chips = [{"label": None, "value": "", "url": _url_with(request, department=""), "active": not selected}]
    for department in Department.objects.annotate(total=Count("hospitals")).filter(total__gt=0).order_by("name"):
        chips.append(
            {
                "label": department,
                "value": str(department.pk),
                "url": _url_with(request, department=str(department.pk)),
                "active": selected == str(department.pk),
            }
        )
    return chips


def _url_with(request, **changes):
    params = request.GET.copy()
    for key, value in changes.items():
        if value in ("", None):
            params.pop(key, None)
        else:
            params[key] = value
    encoded = params.urlencode()
    return f"?{encoded}" if encoded else "?"


def home(request):
    """The landing page is the project's own welcome page."""
    return render(request, "welcome.html")


def hospital_list(request):
    hospitals, filters = _search_hospitals(request)
    context = {
        "hospitals": hospitals,
        "filters": filters,
        "department_chips": _department_filters(request, filters["department"]),
        "search_departments": Department.objects.all(),
        "result_count": hospitals.count(),
    }
    return render(request, "portal/hospital_list.html", context)


def hospital_detail(request, pk):
    hospital = get_object_or_404(
        Hospital.objects.prefetch_related("departments", "doctors__departments"), pk=pk
    )
    doctors = hospital.doctors.prefetch_related("departments").order_by("-rating")
    context = {
        "hospital": hospital,
        "doctors": doctors,
        "min_fee": doctors.aggregate(value=Min("consultation_fee"))["value"],
    }
    return render(request, "portal/hospital_detail.html", context)
