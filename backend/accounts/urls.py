from django.urls import path
from . import views

urlpatterns = [
	path('register/', views.register),
	path('login/', views.login),
	path('activate/', views.activate),
	path('reset-password/request/', views.request_password_reset),
	path('reset-password/confirm/', views.confirm_password_reset),
]
