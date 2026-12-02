
from django.urls import path

from .views import (
    DepartmentListCreateAPIView,
    DepartmentDetailAPIView,
    DepartmentStudentsAPIView
)

urlpatterns = [
    path('',DepartmentListCreateAPIView.as_view(),name='department-list-create'),

    path('<int:pk>/',DepartmentDetailAPIView.as_view(),name='department-detail'),

    path('<int:pk>/students/',DepartmentStudentsAPIView.as_view(),name='department-students'),
]
