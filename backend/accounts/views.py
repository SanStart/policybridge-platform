from django.contrib.auth import authenticate, get_user_model
from django.core.mail import send_mail
from django.conf import settings
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import RegisterSerializer, LoginSerializer, EmailSerializer, PasswordResetConfirmSerializer, UserSerializer
from .tokens import make_token, validate_token

User = get_user_model()


@api_view(["POST"])
@permission_classes([AllowAny])
@parser_classes([MultiPartParser, FormParser])
def register(request):
	serializer = RegisterSerializer(data=request.data)
	serializer.is_valid(raise_exception=True)
	user = serializer.save()
	# Send activation email
	token = make_token(user.email)
	activation_link = f"{request.scheme}://{request.get_host()}/api/auth/activate/?token={token}"
	if settings.DEFAULT_FROM_EMAIL:
		send_mail(
			"Activate your account",
			f"Click to activate: {activation_link}",
			settings.DEFAULT_FROM_EMAIL,
			[user.email],
		)
	return Response({"success": True, "message": "Account created. Check your email to activate."}, status=201)


@api_view(["GET"])
@permission_classes([AllowAny])
def activate(request):
	token = request.query_params.get("token", "")
	email = validate_token(token)
	if not email:
		return Response({"error": "Invalid or expired token"}, status=400)
	try:
		user = User.objects.get(email=email)
		user.is_verified = True
		user.save(update_fields=["is_verified"])
		return Response({"success": True, "message": "Account activated"})
	except User.DoesNotExist:
		return Response({"error": "User not found"}, status=404)


@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):
	serializer = LoginSerializer(data=request.data)
	serializer.is_valid(raise_exception=True)
	email = serializer.validated_data["email"]
	password = serializer.validated_data["password"]
	role = serializer.validated_data["role"]
	# Use username kw so Django maps to USERNAME_FIELD (email)
	user = authenticate(request, username=email, password=password)
	if not user or user.role != role:
		return Response({"error": "Invalid credentials"}, status=401)
	if not user.is_verified:
		return Response({"error": "Account not verified"}, status=401)
	refresh = RefreshToken.for_user(user)
	user_serializer = UserSerializer(user, context={'request': request})
	return Response({
		"access": str(refresh.access_token),
		"refresh": str(refresh),
		"user": {
			"id": user.id,
			"email": user.email,
			"firstName": user.first_name,
			"lastName": user.last_name,
			"role": user.role,
			"organization": user.organization,
			"profilePhotoUrl": user_serializer.data.get("profile_photo_url"),
		},
	})


@api_view(["POST"])
@permission_classes([AllowAny])
def request_password_reset(request):
	serializer = EmailSerializer(data=request.data)
	serializer.is_valid(raise_exception=True)
	email = serializer.validated_data["email"]
	try:
		user = User.objects.get(email=email)
	except User.DoesNotExist:
		return Response({"success": True})
	token = make_token(user.email)
	reset_link = f"{request.scheme}://{request.get_host()}/api/auth/reset-password/confirm/?token={token}"
	if settings.DEFAULT_FROM_EMAIL:
		send_mail(
			"Reset your password",
			f"Click to reset: {reset_link}",
			settings.DEFAULT_FROM_EMAIL,
			[user.email],
		)
	return Response({"success": True})


@api_view(["POST"])
@permission_classes([AllowAny])
def confirm_password_reset(request):
	serializer = PasswordResetConfirmSerializer(data=request.data)
	serializer.is_valid(raise_exception=True)
	email = validate_token(serializer.validated_data["token"])
	if not email:
		return Response({"error": "Invalid or expired token"}, status=400)
	try:
		user = User.objects.get(email=email)
		user.set_password(serializer.validated_data["new_password"])
		user.save()
		return Response({"success": True})
	except User.DoesNotExist:
		return Response({"error": "User not found"}, status=404)
