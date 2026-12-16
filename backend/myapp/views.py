from django.contrib.auth import authenticate
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .serializers import PatientProfileSerializer
import json
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError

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

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        patient = serializer.save()
        token, created = Token.objects.get_or_create(user=patient.user)

        return Response({
            'message': 'Patient registered successfully.',
            'token': token.key,
            'user': {
                'id': patient.user.id,
                'first_name': patient.first_name,
                'last_name': patient.last_name,
                'email': patient.user.email,
            }
        }, status=status.HTTP_201_CREATED)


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
class PatientProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        patient = request.user.patient_profile
        serializer = PatientProfileSerializer(patient)
        return Response(serializer.data)

    def patch(self, request):
        patient = request.user.patient_profile

        serializer = PatientProfileSerializer(
            patient,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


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

# PUBLIC HEALTHCARE FACILITY SEARCH

class HealthcareFacilitySearchView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        location = request.query_params.get('location', '').strip()
        care_type = request.query_params.get('type', '').strip()

        if not location and not care_type:
            return Response(
                {'error': 'Enter a facility type or location.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Search the official Kenyan facility registry.
        search_term = location or care_type

        params = urlencode({
            'search': search_term,
            # 'is_published': 'true',
            # 'is_classified': 'false',
            'page_size': 100,
        })

        registry_url = (
            'https://api.kmhfr.health.go.ke/api/public/facilities/?'
            + params
        )

        try:
            registry_request = Request(
                registry_url,
                headers={'Accept': 'application/json'}
            )

            with urlopen(registry_request, timeout=15) as response:
                data = json.loads(response.read().decode('utf-8'))

            facilities = data.get('results', [])

            # Apply the facility type filter.
            if care_type:
                care_type_lower = care_type.lower()

                facilities = [
                    facility for facility in facilities
                    if care_type_lower in (
                        str(facility.get('facility_type_name', ''))
                        + ' ' +
                        str(facility.get('name', ''))
                    ).lower()
                ]

            results = []

            for facility in facilities:
                results.append({
                    'id': facility.get('id'),
                    'name': facility.get('name'),
                    'facility_type': facility.get('facility_type_name', ''),
                    'address': facility.get('location_desc', ''),
                    'county': facility.get('county', ''),
                    'phone': '',
                    'website': '',
                })

            return Response({
                'count': len(results),
                'results': results,
                'source': 'Kenya Master Health Facility Registry',
            })

        except (URLError, HTTPError, TimeoutError, ValueError) as error:
            return Response(
                {
                    'error': 'The external healthcare directory is currently unavailable.',
                    'details': str(error),
                },
                status=status.HTTP_502_BAD_GATEWAY
            )