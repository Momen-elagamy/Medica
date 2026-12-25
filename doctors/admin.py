from django.contrib import admin

from .models import Doctor


@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ("name", "specialization", "hospital", "experience_years", "rating", "consultation_fee")
    list_filter = ("specialization", "hospital", "departments")
    search_fields = ("name", "name_ar", "specialization", "specialization_ar")
    filter_horizontal = ("departments",)
    readonly_fields = ("created_at", "updated_at")
