from django.shortcuts import render

# Create your views here.


from django.db.models import Q
from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Student
from .serializers import StudentSerializer


class StudentListCreateAPIView(APIView):

    def get(self, request):
        students = Student.objects.select_related(
            'department'
        ).all().order_by('roll_number')

        # Search by roll number, first name, or last name
        search = request.query_params.get('search')

        if search:
            students = students.filter(
                Q(roll_number__icontains=search)
                | Q(first_name__icontains=search)
                | Q(last_name__icontains=search)
            )

        # Filter by department ID
        department_id = request.query_params.get('department')

        if department_id:
            if not department_id.isdigit():
                return Response(
                    {"error": "Department must be a valid numeric ID."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            students = students.filter(department_id=department_id)

        # Filter by student status
        student_status = request.query_params.get('status')

        if student_status:
            valid_statuses = Student.Status.values

            if student_status not in valid_statuses:
                return Response(
                    {
                        "error": "Invalid student status.",
                        "valid_choices": valid_statuses
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            students = students.filter(student_status=student_status)

        serializer = StudentSerializer(students, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = StudentSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class StudentDetailAPIView(APIView):

    def get(self, request, pk):
        student = get_object_or_404(
            Student.objects.select_related('department'),
            pk=pk
        )
        serializer = StudentSerializer(student)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        student = get_object_or_404(Student, pk=pk)
        serializer = StudentSerializer(
            student,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    def patch(self, request, pk):
        student = get_object_or_404(Student, pk=pk)
        serializer = StudentSerializer(
            student,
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

    def delete(self, request, pk):
        student = get_object_or_404(Student, pk=pk)
        student.delete()

        return Response(status=status.HTTP_204_NO_CONTENT)
