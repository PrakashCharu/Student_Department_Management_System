
from django.db.models import Count

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from departments.models import Department
from students.models import Student


class DashboardSummaryAPIView(APIView):

    def get(self, request):

        # Count all students
        total_students = Student.objects.count()

        # Count students by status
        active_students = Student.objects.filter(
            student_status='Active'
        ).count()

        inactive_students = Student.objects.filter(
            student_status='Inactive'
        ).count()

        graduated_students = Student.objects.filter(
            student_status='Graduated'
        ).count()

        # Count departments
        total_departments = Department.objects.count()

        active_departments = Department.objects.filter(
            is_active=True
        ).count()

        inactive_departments = Department.objects.filter(
            is_active=False
        ).count()

        # Get student count for each department
        department_breakdown = Department.objects.annotate(
            total_students=Count('students')
        ).values(
            'id',
            'department_name',
            'department_code',
            'total_students'
        ).order_by('department_name')

        data = {
            'students': {
                'total': total_students,
                'active': active_students,
                'inactive': inactive_students,
                'graduated': graduated_students
            },
            'departments': {
                'total': total_departments,
                'active': active_departments,
                'inactive': inactive_departments
            },
            'department_breakdown': list(department_breakdown)
        }

        return Response(data, status=status.HTTP_200_OK)
