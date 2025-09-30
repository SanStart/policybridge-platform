from django.db import models
from django.conf import settings


class ThematicArea(models.Model):
	name = models.CharField(max_length=100, unique=True)
	description = models.TextField(blank=True)
	color_class = models.CharField(max_length=50, blank=True)
	is_active = models.BooleanField(default=True)

	def __str__(self):
		return self.name


class EvidenceContent(models.Model):
	STATUS_CHOICES = (
		('pending', 'Pending'),
		('under_review', 'Under Review'),
		('approved', 'Approved'),
		('rejected', 'Rejected'),
		('revision_requested', 'Revision Requested'),
	)
	title = models.CharField(max_length=255)
	summary = models.TextField()
	content = models.TextField()
	author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
	theme = models.ForeignKey(ThematicArea, on_delete=models.PROTECT)
	file = models.FileField(upload_to='briefs/', blank=True, null=True)
	thumbnail = models.ImageField(upload_to='thumbnails/', blank=True, null=True)
	status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
	assigned_reviewer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_reviews')
	review_comments = models.TextField(blank=True)
	created_at = models.DateTimeField(auto_now_add=True)
	reviewed_at = models.DateTimeField(null=True, blank=True)
	downloads = models.IntegerField(default=0)

	def __str__(self):
		return self.title
