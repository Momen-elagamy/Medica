"""Hospital and department models.

Field names follow what ``api/serializers.py`` expects: every field listed in
``HospitalSerializer`` and ``DepartmentSerializer`` exists here, and the
related names match the nested serializers (``hospital.departments``,
``hospital.doctors``).
"""
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils.translation import gettext_lazy as _


class Department(models.Model):
    """A medical department, e.g. Cardiology. Bilingual by design."""

    name = models.CharField(_("name"), max_length=120, unique=True)
    name_ar = models.CharField(_("name (Arabic)"), max_length=120, blank=True)
    description = models.TextField(_("description"), blank=True)
    description_ar = models.TextField(_("description (Arabic)"), blank=True)

    class Meta:
        ordering = ["name"]
        verbose_name = _("department")
        verbose_name_plural = _("departments")

    def __str__(self):
        return self.name


class Hospital(models.Model):
    """A hospital or clinic that lists departments and doctors."""

    name = models.CharField(_("name"), max_length=200, unique=True)
    name_ar = models.CharField(_("name (Arabic)"), max_length=200, blank=True)
    description = models.TextField(_("description"), blank=True)
    description_ar = models.TextField(_("description (Arabic)"), blank=True)
    address = models.CharField(_("address"), max_length=255)
    address_ar = models.CharField(_("address (Arabic)"), max_length=255, blank=True)
    phone = models.CharField(_("phone"), max_length=40)
    email = models.EmailField(_("email"), blank=True)
    website = models.URLField(_("website"), blank=True)

    # Kept as a stored value so the API can filter and order on it directly.
    # hospitals.signals refreshes it from the doctors attached to the hospital.
    rating = models.FloatField(
        _("rating"),
        default=0.0,
        validators=[MinValueValidator(0.0), MaxValueValidator(5.0)],
    )

    departments = models.ManyToManyField(
        Department,
        related_name="hospitals",
        verbose_name=_("departments"),
        blank=True,
    )
    image = models.ImageField(_("image"), upload_to="hospitals/", blank=True, null=True)

    created_at = models.DateTimeField(_("created at"), auto_now_add=True)
    updated_at = models.DateTimeField(_("updated at"), auto_now=True)

    class Meta:
        ordering = ["-rating", "name"]
        verbose_name = _("hospital")
        verbose_name_plural = _("hospitals")

    def __str__(self):
        return self.name
