from rest_framework import serializers
from .models import Speech


class SpeechSerializer(serializers.ModelSerializer):
	class Meta:
		model = Speech
		fields = ("id", "user", "evidence_content", "speech_type", "language", "audience", "generated_speech", "created_at")
		read_only_fields = ("user", "generated_speech", "created_at")
