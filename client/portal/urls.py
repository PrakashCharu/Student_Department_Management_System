
from django.urls import path
from . import views

urlpatterns = [
    path('', views.dashboard, name='dashboard'),

    path('departments/',views.department_list,name='department-list'),

    path('students/',views.student_list,name='student-list'),

    path('departments/add/', views.department_form,name='department-add'),

    path('departments/edit/<int:department_id>/',views.department_form,name='department-edit'),

    path('departments/view/<int:department_id>/',views.department_detail,name='department-detail'),

    path('students/add/', views.student_form, name='student-add'),

    path( 'students/edit/<int:student_id>/',views.student_form,name='student-edit'),

    path('students/view/<int:student_id>/',views.student_detail,name='student-detail'),

]
