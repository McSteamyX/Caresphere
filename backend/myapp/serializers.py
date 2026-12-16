from rest_framework import serializers
from django.contrib.auth.models import User
from django.db import transaction

from .models import (
    PatientProfile,
    Appointment,
    HealthJournal,
    MedicalRecord,
    Prescription,
    Notification,
    HealthcareFacility,
    DoctorProfile,
)


# -------------------------------
# PATIENT PROFILE
# -------------------------------

class PatientProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = PatientProfile
        fields = [
            'id',
            'user',
            'first_name',
            'last_name',
            'phone_number',
            'date_of_birth',
            'gender',
            'address',
            'emergency_contact_name',
            'emergency_contact_phone',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'user',
            'created_at',
            'updated_at',
        ]


# -------------------------------
# PATIENT REGISTRATION
# -------------------------------

class PatientRegistrationSerializer(serializers.Serializer):

    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)

    first_name = serializers.CharField(max_length=100)
    last_name = serializers.CharField(max_length=100)
    phone_number = serializers.CharField(max_length=20)

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError(
                "This username is already taken."
            )
        return value

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )
        return value

    @transaction.atomic
    def create(self, validated_data):

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data['first_name'],
            last_name=validated_data['last_name'],
        )

        patient = PatientProfile.objects.create(
            user=user,
            first_name=validated_data['first_name'],
            last_name=validated_data['last_name'],
            phone_number=validated_data['phone_number'],
        )

        return patient

    def to_representation(self, instance):

        return {
            'message': 'Patient registered successfully.',
            'patient': PatientProfileSerializer(instance).data,
        }


# -------------------------------
# APPOINTMENTS
# -------------------------------

class AppointmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Appointment
        fields = [
            'id',
            'patient',
            'doctor',
            'facility',
            'appointment_date',
            'appointment_time',
            'reason',
            'status',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'patient',
            'status',
            'created_at',
        ]


# -------------------------------
# HEALTH JOURNAL
# -------------------------------

class HealthJournalSerializer(serializers.ModelSerializer):

    class Meta:
        model = HealthJournal
        fields = [
            'id',
            'patient',
            'title',
            'entry',
            'entry_date',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'patient',
            'created_at',
            'updated_at',
        ]


# -------------------------------
# MEDICAL RECORDS
# -------------------------------

class MedicalRecordSerializer(serializers.ModelSerializer):

    class Meta:
        model = MedicalRecord
        fields = [
            'id',
            'patient',
            'doctor',
            'record_date',
            'diagnosis',
            'notes',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'patient',
            'created_at',
        ]


# -------------------------------
# PRESCRIPTIONS
# -------------------------------

class PrescriptionSerializer(serializers.ModelSerializer):

    class Meta:
        model = Prescription
        fields = [
            'id',
            'patient',
            'doctor',
            'medication_name',
            'dosage',
            'frequency',
            'instructions',
            'start_date',
            'end_date',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'patient',
            'created_at',
        ]


# -------------------------------
# NOTIFICATIONS
# -------------------------------

class NotificationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Notification
        fields = [
            'id',
            'patient',
            'title',
            'message',
            'is_read',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'patient',
            'created_at',
        ]


# -------------------------------
# HEALTHCARE FACILITIES
# -------------------------------

class HealthcareFacilitySerializer(serializers.ModelSerializer):

    class Meta:
        model = HealthcareFacility
        fields = '__all__'


# -------------------------------
# DOCTOR PROFILES
# -------------------------------

class DoctorProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = DoctorProfile
        fields = [
            'id',
            'user',
            'facility',
            'specialization',
            'license_number',
            'phone_number',
            'bio',
            'is_available',
        ]

        read_only_fields = ['id']