from django.contrib import admin

from .models import Department, Hospital


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ("name", "name_ar", "hospital_count")
    search_fields = ("name", "name_ar")

    def get_queryset(self, request):
        queryset = super().get_queryset(request)
        return queryset.prefetch_related("hospitals")

    @admin.display(description="hospitals")
    def hospital_count(self, obj):
        return obj.hospitals.count()


@admin.register(Hospital)
class HospitalAdmin(admin.ModelAdmin):
    list_display = ("name", "address", "rating", "doctor_count", "phone")
    list_filter = ("departments", "rating")
    search_fields = ("name", "name_ar", "address", "address_ar")
    filter_horizontal = ("departments",)
    readonly_fields = ("rating", "created_at", "updated_at")

    def get_queryset(self, request):
        queryset = super().get_queryset(request)
        return queryset.prefetch_related("departments", "doctors")

    @admin.display(description="doctors")
    def doctor_count(self, obj):
        return obj.doctors.count()
