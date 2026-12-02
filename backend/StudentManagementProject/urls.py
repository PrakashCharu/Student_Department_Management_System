"""
URL configuration for StudentManagementProject project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include

from .views import DashboardSummaryAPIView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Department API routes
    path('api/departments/',include('departments.urls') ),

    # Student API routes
    path('api/students/', include('students.urls')),

    # Dashboard url
     path(
        'api/dashboard/summary/',DashboardSummaryAPIView.as_view(),name='dashboard-summary'),
]
