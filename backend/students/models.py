from django.db import models

# Create your models here.


from django.core.exceptions import ValidationError
from django.core.validators import (
    RegexValidator,
    MinValueValidator,
    MaxValueValidator
)
from django.utils import timezone
from django.db.models import Q


# Phone number must contain exactly 10 digits.
phone_validator = RegexValidator(
    regex=r'^\d{10}$',
    message='Phone number must contain exactly 10 digits.'
)


class Student(models.Model):

    class Gender(models.TextChoices):
        MALE = 'Male', 'Male'
        FEMALE = 'Female', 'Female'
        OTHER = 'Other', 'Other'

    class Status(models.TextChoices):
        ACTIVE = 'Active', 'Active'
        INACTIVE = 'Inactive', 'Inactive'
        GRADUATED = 'Graduated', 'Graduated'

    roll_number = models.CharField(
        max_length=20,
        unique=True
    )

    first_name = models.CharField(
        max_length=50
    )

    last_name = models.CharField(
        max_length=50
    )

    email = models.EmailField(
        unique=True
    )

    phone_number = models.CharField(
        max_length=10,
        validators=[phone_validator]
    )

    date_of_birth = models.DateField()

    gender = models.CharField(
        max_length=10,
        choices=Gender.choices
    )

    address = models.TextField()

    admission_date = models.DateField()

    course_name = models.CharField(
        max_length=100
    )

    percentage = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        validators=[
            MinValueValidator(0),
            MaxValueValidator(100)
        ]
    )

    student_status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.ACTIVE
    )

    department = models.ForeignKey(
        'departments.Department',
        on_delete=models.PROTECT,
        related_name='students'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def clean(self):
        # Remove unnecessary spaces.
        self.roll_number = self.roll_number.strip()
        self.first_name = self.first_name.strip()
        self.last_name = self.last_name.strip()
        self.course_name = self.course_name.strip()

        today = timezone.localdate()

        # Date of birth cannot be in the future.
        if self.date_of_birth and self.date_of_birth > today:
            raise ValidationError({
                'date_of_birth': 'Date of birth cannot be in the future.'
            })

        # Student must be at least 16 years old.
        if self.date_of_birth:
            age = today.year - self.date_of_birth.year

            if (today.month, today.day) < (
                self.date_of_birth.month,
                self.date_of_birth.day
            ):
                age -= 1

            if age < 16:
                raise ValidationError({
                    'date_of_birth': 'Student must be at least 16 years old.'
                })

        # Admission date cannot be in the future.
        if self.admission_date and self.admission_date > today:
            raise ValidationError({
                'admission_date': 'Admission date cannot be in the future.'
            })

    def __str__(self):
        return f"{self.roll_number} - {self.first_name} {self.last_name}"

    class Meta:
        ordering = ['roll_number']
        constraints = [
            models.CheckConstraint(
                condition=Q(percentage__gte=0) & Q(percentage__lte=100),
                name='student_percentage_between_0_and_100'
            )
        ]
