from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework.renderers import JSONOpenAPIRenderer
from rest_framework.schemas import get_schema_view
from .views import HospitalViewSet, DoctorViewSet, DepartmentViewSet

router = DefaultRouter()
router.register(r'hospitals', HospitalViewSet)
router.register(r'doctors', DoctorViewSet)
router.register(r'departments', DepartmentViewSet)

# DRF's own OpenAPI schema view. The CoreAPI docs view needs the optional
# coreapi package, and a deployment that cannot install it 500s every page.
schema_view = get_schema_view(
    title='Medical Booking API',
    description='Hospitals, doctors and departments.',
    version='1.0.0',
    public=True,
    renderer_classes=[JSONOpenAPIRenderer],
)

urlpatterns = [
    path('', include(router.urls)),
    path('docs/', schema_view, name='api-docs'),
    path('auth/', include('rest_framework.urls')),
] 