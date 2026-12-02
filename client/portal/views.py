
from django.shortcuts import render
from .config import API_BASE_URL


def dashboard(request):
    return render(request, 'portal/dashboard.html', {
        'api_base_url': API_BASE_URL
    })


def department_list(request):
    return render(request, 'portal/department_list.html', {
        'api_base_url': API_BASE_URL
    })


def student_list(request):
    return render(request, 'portal/student_list.html', {
        'api_base_url': API_BASE_URL
    })

def department_form(request, department_id=None):
    return render(request, 'portal/department_form.html', {
        'api_base_url': API_BASE_URL,
        'department_id': department_id
    })


def department_detail(request, department_id):
    return render(request, 'portal/department_detail.html', {
        'api_base_url': API_BASE_URL,
        'department_id': department_id
    })


def student_form(request, student_id=None):
    return render(request, 'portal/student_form.html', {
        'api_base_url': API_BASE_URL,
        'student_id': student_id
    })


def student_detail(request, student_id):
    return render(request, 'portal/student_detail.html', {
        'api_base_url': API_BASE_URL,
        'student_id': student_id
    })
