from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
	password = serializers.CharField(write_only=True)

	class Meta:
		model = User
		fields = ("email", "password", "first_name", "last_name", "role", "organization", "phone", "bio", "profile_photo")

	def create(self, validated_data):
		password = validated_data.pop("password")
		user = User(**validated_data)
		user.set_password(password)
		user.is_active = True
		user.is_verified = False
		user.save()
		return user


class UserSerializer(serializers.ModelSerializer):
	profile_photo_url = serializers.SerializerMethodField()

	class Meta:
		model = User
		fields = ("id", "email", "first_name", "last_name", "role", "organization", "phone", "bio", "profile_photo", "profile_photo_url", "is_verified")

	def get_profile_photo_url(self, obj):
		request = self.context.get("request")
		if obj.profile_photo and hasattr(obj.profile_photo, "url"):
			url = obj.profile_photo.url
			if request:
				return request.build_absolute_uri(url)
			return url
		return None


class LoginSerializer(serializers.Serializer):
	email = serializers.EmailField()
	password = serializers.CharField()
	role = serializers.ChoiceField(choices=User._meta.get_field("role").choices)


class EmailSerializer(serializers.Serializer):
	email = serializers.EmailField()


class PasswordResetConfirmSerializer(serializers.Serializer):
	token = serializers.CharField()
	new_password = serializers.CharField()
