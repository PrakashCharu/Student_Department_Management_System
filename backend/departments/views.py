from django.shortcuts import render

# Create your views here.


from django.shortcuts import get_object_or_404
from django.db.models import Count
from django.db.models.deletion import ProtectedError

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Department
from .serializers import DepartmentSerializer


class DepartmentListCreateAPIView(APIView):

    def get(self, request):
        departments = Department.objects.annotate(
            student_count=Count('students')
        ).order_by('department_name')

        # Search by department name or code.
        search = request.query_params.get('search')

        if search:
            departments = departments.filter(
                department_name__icontains=search
            ) | departments.filter(
                department_code__icontains=search
            )

        # Filter by active status.
        is_active = request.query_params.get('is_active')

        if is_active is not None:
            if is_active.lower() in ['true', 'false']:
                departments = departments.filter(
                    is_active=is_active.lower() == 'true'
                )
            else:
                return Response(
                    {'error': 'is_active must be true or false.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

        serializer = DepartmentSerializer(
            departments.distinct(),
            many=True
        )

        data = serializer.data

        # Add the number of students in each department.
        for item, department in zip(data, departments):
            item['student_count'] = department.student_count

        return Response(data)

    def post(self, request):
        serializer = DepartmentSerializer(data=request.data)

        if serializer.is_valid():
            department = serializer.save()

            return Response(
                DepartmentSerializer(department).data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class DepartmentDetailAPIView(APIView):

    def get(self, request, pk):
        department = get_object_or_404(Department, pk=pk)

        serializer = DepartmentSerializer(department)

        return Response(serializer.data)

    def put(self, request, pk):
        department = get_object_or_404(Department, pk=pk)

        serializer = DepartmentSerializer(
            department,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        department = get_object_or_404(Department, pk=pk)

        serializer = DepartmentSerializer(
            department,
            data=request.data,
            partial=True
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):
        department = get_object_or_404(Department, pk=pk)

        try:
            department.delete()

            return Response(
                {'message': 'Department deleted successfully.'},
                status=status.HTTP_200_OK
            )

        except ProtectedError:
            return Response(
                {
                    'error': 'Cannot delete this department because students are assigned to it.'
                },
                status=status.HTTP_400_BAD_REQUEST
            )


class DepartmentStudentsAPIView(APIView):

    def get(self, request, pk):
        department = get_object_or_404(Department, pk=pk)

        students = department.students.select_related(
            'department'
        ).all()

        from students.serializers import StudentSerializer

        serializer = StudentSerializer(students, many=True)

        return Response(serializer.data)
