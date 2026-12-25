"""Doctor model.

Field names follow ``DoctorSerializer`` and ``DoctorDetailSerializer`` in
``api/serializers.py``. ``hospital`` carries ``related_name="doctors"`` because
``HospitalDetailSerializer`` nests them as ``hospital.doctors``.
"""
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils.translation import gettext_lazy as _

from hospitals.models import Department, Hospital


class Doctor(models.Model):
    name = models.CharField(_("name"), max_length=200)
    name_ar = models.CharField(_("name (Arabic)"), max_length=200, blank=True)
    specialization = models.CharField(_("specialization"), max_length=120)
    specialization_ar = models.CharField(_("specialization (Arabic)"), max_length=120, blank=True)
    qualifications = models.TextField(_("qualifications"), blank=True)
    qualifications_ar = models.TextField(_("qualifications (Arabic)"), blank=True)
    experience_years = models.PositiveIntegerField(_("years of experience"), default=0)

    hospital = models.ForeignKey(
        Hospital,
        related_name="doctors",
        on_delete=models.CASCADE,
        verbose_name=_("hospital"),
    )
    departments = models.ManyToManyField(
        Department,
        related_name="doctors",
        verbose_name=_("departments"),
        blank=True,
    )

    phone = models.CharField(_("phone"), max_length=40, blank=True)
    email = models.EmailField(_("email"), blank=True)
    image = models.ImageField(_("image"), upload_to="doctors/", blank=True, null=True)

    rating = models.FloatField(
        _("rating"),
        default=0.0,
        validators=[MinValueValidator(0.0), MaxValueValidator(5.0)],
    )
    consultation_fee = models.DecimalField(
        _("consultation fee"), max_digits=8, decimal_places=2, default=0
    )

    bio = models.TextField(_("biography"), blank=True)
    bio_ar = models.TextField(_("biography (Arabic)"), blank=True)
    languages = models.JSONField(_("languages"), default=list, blank=True)

    created_at = models.DateTimeField(_("created at"), auto_now_add=True)
    updated_at = models.DateTimeField(_("updated at"), auto_now=True)

    class Meta:
        ordering = ["-rating", "name"]
        verbose_name = _("doctor")
        verbose_name_plural = _("doctors")

    def __str__(self):
        return f"{self.name} ({self.specialization})"
