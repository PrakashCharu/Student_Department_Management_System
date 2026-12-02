
from rest_framework import serializers
from django.utils import timezone

from .models import Student
from departments.models import Department


class StudentSerializer(serializers.ModelSerializer):

    department_name = serializers.CharField(
        source='department.department_name',
        read_only=True
    )

    class Meta:
        model = Student

        fields = [
            'id',
            'roll_number',
            'first_name',
            'last_name',
            'email',
            'phone_number',
            'date_of_birth',
            'gender',
            'address',
            'admission_date',
            'course_name',
            'percentage',
            'student_status',
            'department',
            'department_name',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'department_name',
            'created_at',
            'updated_at',
        ]

    def validate_roll_number(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Roll number cannot be empty."
            )

        return value

    def validate_first_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "First name cannot be empty."
            )

        return value

    def validate_last_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Last name cannot be empty."
            )

        return value

    def validate_phone_number(self, value):
        value = value.strip()

        if not value.isdigit() or len(value) != 10:
            raise serializers.ValidationError(
                "Phone number must contain exactly 10 digits."
            )

        return value

    def validate_date_of_birth(self, value):
        today = timezone.localdate()

        if value > today:
            raise serializers.ValidationError(
                "Date of birth cannot be in the future."
            )

        age = today.year - value.year

        if (today.month, today.day) < (value.month, value.day):
            age -= 1

        if age < 16:
            raise serializers.ValidationError(
                "Student must be at least 16 years old."
            )

        return value

    def validate_admission_date(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError(
                "Admission date cannot be in the future."
            )

        return value

    def validate_course_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Course name cannot be empty."
            )

        return value

    def validate(self, attrs):
        department = attrs.get(
            'department',
            self.instance.department if self.instance else None
        )

        # A new student must be assigned to an active department.
        # An existing student can retain their current department
        # even if that department later becomes inactive.
        if department:
            is_new_department = (
                self.instance is None
                or department.pk != self.instance.department_id
            )

            if is_new_department and not department.is_active:
                raise serializers.ValidationError({
                    'department': 'Students can only be assigned to active departments.'
                })

        return attrs
