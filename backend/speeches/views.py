import os
import requests
from rest_framework import permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from groq import Groq
from content.models import EvidenceContent
from .models import Speech
from django.conf import settings


def generate_prompt(content: EvidenceContent, speech_type: str, language: str, audience: str) -> str:
	lang_tag = "Swahili" if language.lower().startswith("sw") else "English"
	return (
		f"Generate a substantive {speech_type} in {lang_tag} based on the following policy brief summary. "
		f"Tailor it for the audience: {audience}. Use evidence, clear structure, and actionable recommendations.\n"
		f"Title: {content.title}\n"
		f"Summary: {content.summary}\n"
	)


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def generate_speech(request):
	content_id = request.data.get("content_id")
	speech_type = request.data.get("speech_type", "speech")
	language = request.data.get("language", "en")
	audience = request.data.get("audience", "policymaker")
	if not content_id:
		return Response({"error": "content_id is required"}, status=400)
	try:
		content = EvidenceContent.objects.get(id=content_id, status="approved")
	except EvidenceContent.DoesNotExist:
		return Response({"error": "Content not found or not approved"}, status=404)

	from django.conf import settings
	api_key = getattr(settings, 'GROQ_API_KEY', '')
	if not api_key:
		return Response({"error": "GROQ_API_KEY not configured"}, status=500)

	client = Groq(api_key=api_key)
	prompt = generate_prompt(content, speech_type, language, audience)
	completion = client.chat.completions.create(
		model="llama-3.1-70b-versatile",
		messages=[{"role": "user", "content": prompt}],
		temperature=0.4,
		max_tokens=1200,
	)
	text = completion.choices[0].message.content

	speech = Speech.objects.create(
		user=request.user,
		evidence_content=content,
		speech_type=speech_type,
		language=language,
		audience=audience,
		generated_speech=text or "",
	)
	return Response({"id": speech.id, "created_at": speech.created_at, "generated_speech": speech.generated_speech})


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def generate_speech_audio(request):
	"""
	Generate actual audio speech using Groq TTS API
	"""
	content_id = request.data.get("content_id")
	language = request.data.get("language", "english")
	audience = request.data.get("audience", "general")
	
	if not content_id:
		return Response({"error": "content_id is required"}, status=400)
	
	try:
		content = EvidenceContent.objects.get(id=content_id, status="approved")
	except EvidenceContent.DoesNotExist:
		return Response({"error": "Content not found or not approved"}, status=404)

	api_key = getattr(settings, 'GROQ_API_KEY', '')
	if not api_key:
		return Response({"error": "GROQ_API_KEY not configured"}, status=500)

	# Prepare speech text
	lang_tag = "Swahili" if language.lower().startswith("sw") else "English"
	speech_text = f"""
	{content.title}
	
	{content.summary}
	
	This evidence-based approach provides clear guidance for {audience} implementation.
	"""
	
	# Call Groq TTS API
	try:
		url = "https://api.groq.com/openai/v1/audio/speech"
		
		payload = {
			"model": "playai-tts",
			"input": speech_text,
			"voice": "Fritz-PlayAI",
			"response_format": "wav",
			"speed": 1.0
		}
		
		headers = {
			"Authorization": f"Bearer {api_key}",
			"Content-Type": "application/json"
		}
		
		response = requests.post(url, headers=headers, json=payload)
		
		if response.status_code == 200:
			# Save speech record
			speech = Speech.objects.create(
				user=request.user,
				evidence_content=content,
				speech_type="audio_speech",
				language=language,
				audience=audience,
				generated_speech=speech_text
			)
			
			return Response({
				"success": True,
				"speech_id": speech.id,
				"text": speech_text,
				"audio_size": len(response.content),
				"message": f"Audio speech generated successfully in {lang_tag} for {audience} audience"
			})
		else:
			return Response({"error": f"Groq API error: {response.status_code}"}, status=500)
			
	except Exception as e:
		return Response({"error": str(e)}, status=500)
