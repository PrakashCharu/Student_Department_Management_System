from django.db import models

# Create your models here.

from django.db import models
from django.core.exceptions import ValidationError
from django.core.validators import RegexValidator
from django.utils import timezone


# Validates that the contact number contains exactly 10 digits.

phone_validator = RegexValidator(
    regex=r'^\d{10}$',
    message='Contact number must contain exactly 10 digits.'
)


class Department(models.Model):

    department_name = models.CharField(
        max_length=100,
        unique=True
    )

    department_code = models.CharField(
        max_length=10,
        unique=True
    )

    description = models.TextField(
        blank=True,
        null=True
    )

    hod_name = models.CharField(
        max_length=100
    )

    email = models.EmailField(
        unique=True
    )

    contact_number = models.CharField(
        max_length=10,
        validators=[phone_validator]
    )

    established_date = models.DateField()

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def clean(self):
        # Remove unnecessary spaces from text fields.
        self.department_name = self.department_name.strip()
        self.department_code = self.department_code.strip().upper()
        self.hod_name = self.hod_name.strip()

        # Department establishment date cannot be in the future.
        if self.established_date and self.established_date > timezone.localdate():
            raise ValidationError({
                'established_date': 'Establishment date cannot be in the future.'
            })

    def __str__(self):
        return f"{self.department_name} ({self.department_code})"

    class Meta:
        ordering = ['department_name']
        verbose_name = 'Department'
        verbose_name_plural = 'Departments'
