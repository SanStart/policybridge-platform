from django.urls import path
from . import views

urlpatterns = [
	path('evidence-content/', views.get_evidence_content),
	path('thematic-areas/', views.get_thematic_areas),
	path('evidence-content/submit/', views.submit_evidence_content),
	path('review/', views.get_content_for_review),
	path('review/<int:content_id>/', views.update_content_review),
]
