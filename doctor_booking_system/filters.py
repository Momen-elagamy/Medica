"""Filter backend that keeps the OpenAPI docs page working.

``django-filter`` 24 dropped the DRF schema hooks from its backend. DRF's schema
generator still calls ``get_schema_operation_parameters`` on every registered
backend, so the docs view raised ``AttributeError`` and returned a 500. This
subclass adds the hook back, reporting no filter parameters.
"""
from django_filters.rest_framework import DjangoFilterBackend


class SchemaTolerantFilterBackend(DjangoFilterBackend):
    def get_schema_operation_parameters(self, view):
        return []
