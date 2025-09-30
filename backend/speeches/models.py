from django.db import models
from django.conf import settings
from content.models import EvidenceContent


class Speech(models.Model):
	user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
	evidence_content = models.ForeignKey(EvidenceContent, on_delete=models.CASCADE)
	speech_type = models.CharField(max_length=100)
	language = models.CharField(max_length=20, choices=(('en', 'English'), ('sw', 'Swahili')))
	audience = models.CharField(max_length=100)
	generated_speech = models.TextField()
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self):
		return f"Speech #{self.id} for {self.evidence_content_id}"
