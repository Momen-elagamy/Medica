"""Keep a hospital's rating in step with the doctors listed under it.

The stored value is what the API filters and orders on, so it is refreshed
whenever a doctor is saved or removed. ``QuerySet.update`` is used on purpose:
it writes the column without re-triggering ``save()`` or these signals.
"""
from django.db.models import Avg
from django.db.models.signals import post_delete, post_save
from django.dispatch import receiver

from doctors.models import Doctor

from .models import Hospital


def _refresh_hospital_rating(hospital):
    if hospital is None:
        return
    average = hospital.doctors.aggregate(value=Avg("rating"))["value"]
    if average is None:
        return
    Hospital.objects.filter(pk=hospital.pk).update(rating=round(average, 1))


@receiver(post_save, sender=Doctor, dispatch_uid="hospitals.refresh_rating_on_save")
def refresh_rating_on_doctor_save(sender, instance, **kwargs):
    _refresh_hospital_rating(instance.hospital)


@receiver(post_delete, sender=Doctor, dispatch_uid="hospitals.refresh_rating_on_delete")
def refresh_rating_on_doctor_delete(sender, instance, **kwargs):
    _refresh_hospital_rating(instance.hospital)
