from django.urls import path
from . import views

urlpatterns = [

    # Patient
    path('register/', views.PatientRegistrationView.as_view()),
    path('login/', views.PatientLoginView.as_view()),
    path('patients/', views.PatientProfileView.as_view()),

    # Appointments
    path('appointments/', views.AppointmentListCreateView.as_view()),
    path('appointments/<int:pk>/', views.AppointmentDetailView.as_view()),

    # Health Journal
    path('journal/', views.HealthJournalListCreateView.as_view()),
    path('journal/<int:pk>/', views.HealthJournalDetailView.as_view()),

    # Medical Records
    path('medical-records/', views.MedicalRecordListView.as_view()),

    # Prescriptions
    path('prescriptions/', views.PrescriptionListView.as_view()),

    # Notifications
    path('notifications/', views.NotificationListView.as_view()),

    # Healthcare Facilities
    path('facilities/', views.HealthcareFacilityListView.as_view()),
    path('facilities/search/', views.HealthcareFacilitySearchView.as_view()),

    # Doctors
    path('doctors/', views.DoctorProfileListView.as_view()),


]