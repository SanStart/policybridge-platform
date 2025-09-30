from rest_framework import serializers
from .models import EvidenceContent, ThematicArea


class ThematicAreaSerializer(serializers.ModelSerializer):
	class Meta:
		model = ThematicArea
		fields = ("id", "name", "description", "color_class")


class EvidenceContentSerializer(serializers.ModelSerializer):
	theme_name = serializers.CharField(source="theme.name", read_only=True)
	author_name = serializers.SerializerMethodField()
	thumbnail_url = serializers.SerializerMethodField()

	class Meta:
		model = EvidenceContent
		fields = (
			"id",
			"title",
			"summary",
			"content",
			"author",
			"theme",
			"theme_name",
			"author_name",
			"file",
			"thumbnail_url",
			"status",
			"review_comments",
			"created_at",
		)
		read_only_fields = ("author", "status", "review_comments", "created_at")

	def get_author_name(self, obj):
		return f"{obj.author.first_name} {obj.author.last_name}".strip() or obj.author.email

	def get_thumbnail_url(self, obj):
		request = self.context.get("request")
		if obj.thumbnail and hasattr(obj.thumbnail, "url"):
			url = obj.thumbnail.url
			if request:
				return request.build_absolute_uri(url)
			return url
		return None
