from django.contrib.auth.models import AbstractUser
from django.db import models
from .managers import UserManager


class User(AbstractUser):
	ROLE_CHOICES = (
		("policymaker", "Policymaker"),
		("implementer", "Implementer"),
		("reviewer", "Reviewer"),
		("admin", "Admin"),
	)
	username = None
	email = models.EmailField(unique=True)
	role = models.CharField(max_length=20, choices=ROLE_CHOICES)
	organization = models.CharField(max_length=255, blank=True)
	phone = models.CharField(max_length=50, blank=True)
	bio = models.TextField(blank=True)
	profile_photo = models.ImageField(upload_to='profile_photos/', blank=True, null=True)
	is_verified = models.BooleanField(default=False)

	USERNAME_FIELD = "email"
	REQUIRED_FIELDS = []

	objects = UserManager()

	def __str__(self) -> str:
		return f"{self.email} ({self.role})"
