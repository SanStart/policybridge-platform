from django.urls import path
from . import views

urlpatterns = [
	path('generate-speech/', views.generate_speech),
	path('generate-speech-audio/', views.generate_speech_audio),
]
