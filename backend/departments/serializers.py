
from rest_framework import serializers
from django.utils import timezone

from .models import Department


class DepartmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Department

        fields = [
            'id',
            'department_name',
            'department_code',
            'description',
            'hod_name',
            'email',
            'contact_number',
            'established_date',
            'is_active',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]

    def validate_department_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Department name cannot be empty."
            )

        return value

    def validate_department_code(self, value):
        value = value.strip().upper()

        if not value:
            raise serializers.ValidationError(
                "Department code cannot be empty."
            )

        return value

    def validate_hod_name(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "HOD name cannot be empty."
            )

        return value

    def validate_contact_number(self, value):
        value = value.strip()

        if not value.isdigit() or len(value) != 10:
            raise serializers.ValidationError(
                "Contact number must contain exactly 10 digits."
            )

        return value

    def validate_established_date(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError(
                "Establishment date cannot be in the future."
            )

        return value
