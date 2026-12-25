"""Server-rendered pages for doctors."""
from django.db.models import Count, Q
from django.shortcuts import get_object_or_404, render

from hospitals.models import Department, Hospital

from .models import Doctor

SORT_OPTIONS = {
    "rating": ("-rating", "name"),
    "fee_low": ("consultation_fee", "name"),
    "experience": ("-experience_years", "name"),
}
DEFAULT_SORT = "rating"


def _filtered_doctors(request):
    doctors = Doctor.objects.select_related("hospital").prefetch_related("departments")

    query = request.GET.get("q", "").strip()
    if query:
        doctors = doctors.filter(
            Q(name__icontains=query)
            | Q(name_ar__icontains=query)
            | Q(specialization__icontains=query)
            | Q(specialization_ar__icontains=query)
        )

    specialization = request.GET.get("specialization", "").strip()
    if specialization:
        doctors = doctors.filter(specialization__iexact=specialization)

    hospital = request.GET.get("hospital", "").strip()
    if hospital.isdigit():
        doctors = doctors.filter(hospital_id=int(hospital))

    sort = request.GET.get("sort", DEFAULT_SORT)
    if sort not in SORT_OPTIONS:
        sort = DEFAULT_SORT
    doctors = doctors.order_by(*SORT_OPTIONS[sort])

    return doctors, {
        "q": query,
        "specialization": specialization,
        "hospital": hospital,
        "sort": sort,
    }


def _url_with(request, **changes):
    params = request.GET.copy()
    for key, value in changes.items():
        if value in ("", None):
            params.pop(key, None)
        else:
            params[key] = value
    encoded = params.urlencode()
    return f"?{encoded}" if encoded else "?"


def doctor_list(request):
    doctors, filters = _filtered_doctors(request)
    specializations = (
        Doctor.objects.values_list("specialization", flat=True).distinct().order_by("specialization")
    )
    context = {
        "doctors": doctors,
        "filters": filters,
        "specializations": specializations,
        "hospitals": Hospital.objects.order_by("name"),
        "result_count": doctors.count(),
        "specialization_chips": [
            {
                "label": value,
                "value": value,
                "url": _url_with(request, specialization="" if filters["specialization"] == value else value),
                "active": filters["specialization"] == value,
            }
            for value in specializations
        ],
    }
    return render(request, "portal/doctor_list.html", context)


def doctor_detail(request, pk):
    doctor = get_object_or_404(
        Doctor.objects.select_related("hospital").prefetch_related("departments"), pk=pk
    )
    colleagues = (
        Doctor.objects.filter(hospital=doctor.hospital)
        .exclude(pk=doctor.pk)
        .prefetch_related("departments")
        .order_by("-rating")[:3]
    )
    context = {"doctor": doctor, "colleagues": colleagues}
    return render(request, "portal/doctor_detail.html", context)
