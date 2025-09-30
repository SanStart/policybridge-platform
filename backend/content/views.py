from django.utils import timezone
from rest_framework import status, permissions
from rest_framework.permissions import AllowAny
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response

from .models import EvidenceContent, ThematicArea
from .serializers import EvidenceContentSerializer, ThematicAreaSerializer
import fitz  # PyMuPDF
from django.core.files.base import ContentFile
import io


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_evidence_content(request):
	theme = request.query_params.get("theme")
	search = request.query_params.get("search")
	user = request.user
	
	# For implementers, show their own content regardless of status
	# For others, show only approved content
	if user.role == "implementer":
		qs = EvidenceContent.objects.filter(author=user).select_related("theme", "author")
	else:
		qs = EvidenceContent.objects.filter(status="approved").select_related("theme", "author")
	
	if theme:
		qs = qs.filter(theme__name=theme)
	if search:
		qs = qs.filter(title__icontains=search) | qs.filter(summary__icontains=search)
	
	serializer = EvidenceContentSerializer(qs.order_by("-created_at"), many=True, context={'request': request})
	return Response(serializer.data)


@api_view(["GET"])
@permission_classes([AllowAny])
def get_thematic_areas(request):
	qs = ThematicArea.objects.filter(is_active=True)
	return Response(ThematicAreaSerializer(qs, many=True).data)


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def submit_evidence_content(request):
    try:
        mutable = request.data.copy()
        # Support both 'theme' and 'themeId' from clients
        if not mutable.get("theme") and mutable.get("themeId"):
            mutable["theme"] = mutable.get("themeId")

        serializer = EvidenceContentSerializer(data=mutable)
        if serializer.is_valid():
            instance = serializer.save(author=request.user, status="pending")
            # Generate thumbnail if PDF uploaded
            uploaded = request.FILES.get("file")
            if uploaded and uploaded.name.lower().endswith(".pdf"):
                try:
                    with fitz.open(stream=uploaded.read(), filetype="pdf") as doc:
                        if doc.page_count > 0:
                            page = doc.load_page(0)
                            pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))
                            img_bytes = pix.tobytes("png")
                            thumb_name = f"thumb_{instance.id}.png"
                            instance.thumbnail.save(thumb_name, ContentFile(img_bytes), save=True)
                except Exception:
                    pass
            return Response({"id": instance.id, "title": instance.title, "status": instance.status}, status=201)
        return Response({"error": "Validation failed", "details": serializer.errors}, status=400)
    except Exception as e:
        return Response({"error": "Upload failed", "detail": str(e)}, status=500)


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def get_content_for_review(request):
	user = request.user
	qs = EvidenceContent.objects.filter(status__in=["pending", "under_review"]).select_related("theme", "author")
	assigned = qs.filter(assigned_reviewer=user)
	if assigned.exists():
		qs = assigned
	return Response(EvidenceContentSerializer(qs.order_by("created_at"), many=True).data)


@api_view(["POST"])
@permission_classes([permissions.IsAuthenticated])
def update_content_review(request, content_id: int):
	try:
		content = EvidenceContent.objects.get(id=content_id)
	except EvidenceContent.DoesNotExist:
		return Response({"error": "Not found"}, status=404)
	status_value = request.data.get("status")
	review_comments = request.data.get("reviewComments", "")
	if status_value not in {"approved", "revision_requested", "rejected"}:
		return Response({"error": "Invalid status"}, status=400)
	content.status = status_value
	content.review_comments = review_comments
	content.assigned_reviewer = request.user
	content.reviewed_at = timezone.now()
	content.save()
	return Response({"id": content.id, "title": content.title, "status": content.status})
