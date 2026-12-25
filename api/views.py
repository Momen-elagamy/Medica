from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from doctor_booking_system.filters import SchemaTolerantFilterBackend
from hospitals.models import Hospital, Department
from doctors.models import Doctor
from .serializers import (
    HospitalSerializer, HospitalDetailSerializer,
    DoctorSerializer, DoctorDetailSerializer,
    DepartmentSerializer
)


class HospitalViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Hospital.objects.all()
    serializer_class = HospitalSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [SchemaTolerantFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['rating', 'departments']
    search_fields = ['name', 'name_ar', 'description', 'description_ar', 'address', 'address_ar']
    ordering_fields = ['name', 'rating', 'created_at']
    ordering = ['-rating', 'name']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return HospitalDetailSerializer
        return HospitalSerializer

    @action(detail=True, methods=['get'])
    def doctors(self, request, pk=None):
        """Get all doctors for a specific hospital"""
        hospital = self.get_object()
        doctors = Doctor.objects.filter(hospital=hospital)
        serializer = DoctorSerializer(doctors, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def top_rated(self, request):
        """Get top rated hospitals"""
        hospitals = Hospital.objects.filter(rating__gte=4.0).order_by('-rating')[:10]
        serializer = self.get_serializer(hospitals, many=True)
        return Response(serializer.data)


class DoctorViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [SchemaTolerantFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['hospital', 'departments', 'experience_years', 'consultation_fee']
    search_fields = ['name', 'name_ar', 'specialization', 'specialization_ar']
    ordering_fields = ['name', 'rating', 'experience_years', 'consultation_fee']
    ordering = ['-rating', 'name']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return DoctorDetailSerializer
        return DoctorSerializer

    @action(detail=False, methods=['get'])
    def specialists(self, request):
        """Get doctors by specialization"""
        specialization = request.query_params.get('specialization', '')
        if specialization:
            doctors = Doctor.objects.filter(specialization__icontains=specialization)
        else:
            doctors = Doctor.objects.all()
        serializer = self.get_serializer(doctors, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def top_rated(self, request):
        """Get top rated doctors"""
        doctors = Doctor.objects.filter(rating__gte=4.0).order_by('-rating')[:10]
        serializer = self.get_serializer(doctors, many=True)
        return Response(serializer.data)


class DepartmentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'name_ar', 'description', 'description_ar']
    ordering_fields = ['name']
    ordering = ['name']

    @action(detail=True, methods=['get'])
    def doctors(self, request, pk=None):
        """Get all doctors in a specific department"""
        department = self.get_object()
        doctors = Doctor.objects.filter(departments=department)
        serializer = DoctorSerializer(doctors, many=True)
        return Response(serializer.data) 