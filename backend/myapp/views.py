from django.contrib.auth import authenticate
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.views import APIView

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

from .serializers import (
    PatientProfileSerializer,
    PatientRegistrationSerializer,
    AppointmentSerializer,
    HealthJournalSerializer,
    MedicalRecordSerializer,
    PrescriptionSerializer,
    NotificationSerializer,
    HealthcareFacilitySerializer,
    DoctorProfileSerializer,
)


# PATIENT REGISTRATION

class PatientRegistrationView(generics.CreateAPIView):
    serializer_class = PatientRegistrationSerializer
    permission_classes = [permissions.AllowAny]


# PATIENT LOGIN

class PatientLoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is not None:
            if not PatientProfile.objects.filter(user=user).exists():
                return Response(
                    {'error': 'Patient account not found.'},
                    status=status.HTTP_403_FORBIDDEN
                )

            token, created = Token.objects.get_or_create(user=user)

            return Response({
                'message': 'Login successful.',
                'token': token.key,
                'user_id': user.id,
                'username': user.username,
            })

        return Response(
            {'error': 'Invalid username or password.'},
            status=status.HTTP_400_BAD_REQUEST
        )


# PATIENT PROFILE

class PatientProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = PatientProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return PatientProfile.objects.get(user=self.request.user)


# APPOINTMENTS

class AppointmentListCreateView(generics.ListCreateAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Appointment.objects.filter(
            patient__user=self.request.user
        )

    def perform_create(self, serializer):
        patient = PatientProfile.objects.get(user=self.request.user)
        serializer.save(patient=patient)


class AppointmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Appointment.objects.filter(
            patient__user=self.request.user
        )


# HEALTH JOURNAL

class HealthJournalListCreateView(generics.ListCreateAPIView):
    serializer_class = HealthJournalSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return HealthJournal.objects.filter(
            patient__user=self.request.user
        )

    def perform_create(self, serializer):
        patient = PatientProfile.objects.get(user=self.request.user)
        serializer.save(patient=patient)


class HealthJournalDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = HealthJournalSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return HealthJournal.objects.filter(
            patient__user=self.request.user
        )


# MEDICAL RECORDS

class MedicalRecordListView(generics.ListAPIView):
    serializer_class = MedicalRecordSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return MedicalRecord.objects.filter(
            patient__user=self.request.user
        )


# PRESCRIPTIONS

class PrescriptionListView(generics.ListAPIView):
    serializer_class = PrescriptionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Prescription.objects.filter(
            patient__user=self.request.user
        )


# NOTIFICATIONS

class NotificationListView(generics.ListAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Notification.objects.filter(
            patient__user=self.request.user
        )


# HEALTHCARE FACILITIES

class HealthcareFacilityListView(generics.ListAPIView):
    serializer_class = HealthcareFacilitySerializer
    permission_classes = [permissions.AllowAny]

    queryset = HealthcareFacility.objects.all()


# DOCTOR PROFILES

class DoctorProfileListView(generics.ListAPIView):
    serializer_class = DoctorProfileSerializer
    permission_classes = [permissions.AllowAny]

    queryset = DoctorProfile.objects.all()
