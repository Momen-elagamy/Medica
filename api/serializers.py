from rest_framework import serializers
from hospitals.models import Hospital, Department
from doctors.models import Doctor


class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = ['id', 'name', 'name_ar', 'description', 'description_ar']


class HospitalSerializer(serializers.ModelSerializer):
    departments = DepartmentSerializer(many=True, read_only=True)
    
    class Meta:
        model = Hospital
        fields = [
            'id', 'name', 'name_ar', 'description', 'description_ar',
            'address', 'address_ar', 'phone', 'email', 'website',
            'rating', 'departments', 'image', 'created_at', 'updated_at'
        ]


class DoctorSerializer(serializers.ModelSerializer):
    hospital = HospitalSerializer(read_only=True)
    departments = DepartmentSerializer(many=True, read_only=True)
    
    class Meta:
        model = Doctor
        fields = [
            'id', 'name', 'name_ar', 'specialization', 'specialization_ar',
            'qualifications', 'qualifications_ar', 'experience_years',
            'hospital', 'departments', 'phone', 'email', 'image',
            'rating', 'consultation_fee', 'created_at', 'updated_at'
        ]


class HospitalDetailSerializer(HospitalSerializer):
    doctors = DoctorSerializer(many=True, read_only=True)
    
    class Meta(HospitalSerializer.Meta):
        fields = HospitalSerializer.Meta.fields + ['doctors']


class DoctorDetailSerializer(DoctorSerializer):
    class Meta(DoctorSerializer.Meta):
        fields = DoctorSerializer.Meta.fields + ['bio', 'bio_ar', 'languages'] 