from django.contrib import admin
from .models import (
    PatientProfile,
    Appointment,
    HealthJournal,
    HealthcareFacility,
    DoctorProfile,
    MedicalRecord,
    Prescription,
    Notification,
)


@admin.register(PatientProfile)
class PatientProfileAdmin(admin.ModelAdmin):
    list_display = (
        'first_name',
        'last_name',
        'phone_number',
        'user',
        'created_at',
    )
    search_fields = (
        'first_name',
        'last_name',
        'phone_number',
        'user__username',
        'user__email',
    )


@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = (
        'patient',
        'doctor',
        'facility',
        'appointment_date',
        'appointment_time',
        'status',
    )
    list_filter = ('status', 'appointment_date')
    search_fields = (
        'patient__first_name',
        'patient__last_name',
        'reason',
    )


@admin.register(HealthJournal)
class HealthJournalAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'patient',
        'entry_date',
        'created_at',
    )
    search_fields = (
        'title',
        'patient__first_name',
        'patient__last_name',
    )
    list_filter = ('entry_date',)


@admin.register(HealthcareFacility)
class HealthcareFacilityAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'facility_type',
        'county',
        'phone_number',
    )
    list_filter = ('facility_type', 'county')
    search_fields = ('name', 'county', 'address')


@admin.register(DoctorProfile)
class DoctorProfileAdmin(admin.ModelAdmin):
    list_display = (
        'user',
        'specialization',
        'facility',
        'is_available',
    )
    list_filter = ('specialization', 'is_available')
    search_fields = (
        'user__username',
        'user__first_name',
        'user__last_name',
        'license_number',
    )


@admin.register(MedicalRecord)
class MedicalRecordAdmin(admin.ModelAdmin):
    list_display = (
        'patient',
        'doctor',
        'diagnosis',
        'record_date',
    )
    list_filter = ('record_date',)
    search_fields = (
        'patient__first_name',
        'patient__last_name',
        'diagnosis',
    )


@admin.register(Prescription)
class PrescriptionAdmin(admin.ModelAdmin):
    list_display = (
        'medication_name',
        'patient',
        'doctor',
        'start_date',
        'end_date',
    )
    search_fields = (
        'medication_name',
        'patient__first_name',
        'patient__last_name',
    )


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'patient',
        'is_read',
        'created_at',
    )
    list_filter = ('is_read', 'created_at')
    search_fields = (
        'title',
        'patient__first_name',
        'patient__last_name',
    )