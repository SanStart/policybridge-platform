from django.db.models import Count, Sum, Avg, Q
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from content.models import EvidenceContent
from speeches.models import Speech


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def user_dashboard(request):
	user = request.user
	role = user.role
	if role == "implementer":
		stats = {
			"briefs_submitted": EvidenceContent.objects.filter(author=user).count(),
			"briefs_approved": EvidenceContent.objects.filter(author=user, status="approved").count(),
			"total_downloads": EvidenceContent.objects.filter(author=user, status="approved").aggregate(n=Sum("downloads"))[["n"] if False else "n"] or 0,
			"mp_usage": Speech.objects.filter(evidence_content__author=user).values("user").distinct().count(),
		}
		return Response(stats)
	elif role == "policymaker":
		stats = {
			"content_accessed": 0,
			"speeches_generated": Speech.objects.filter(user=user).count(),
			"total_tokens": 0,
			"contributions": EvidenceContent.objects.filter(author=user).count(),
		}
		return Response(stats)
	elif role == "reviewer":
		approved_rejected = EvidenceContent.objects.filter(assigned_reviewer=user, status__in=["approved", "rejected"]).count()
		pending = EvidenceContent.objects.filter(assigned_reviewer=user, status="pending").count()
		# Simplified approval rate and avg review time
		stats = {
			"briefs_reviewed": approved_rejected,
			"pending_reviews": pending,
			"approval_rate": 0,
			"avg_review_days": 0,
		}
		return Response(stats)
	return Response({})
