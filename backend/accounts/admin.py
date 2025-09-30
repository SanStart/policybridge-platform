from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin
from django.utils.translation import gettext_lazy as _
from .models import User


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
	ordering = ("email",)
	list_display = ("email", "first_name", "last_name", "role", "is_staff", "is_superuser", "is_verified")
	list_filter = ("role", "is_staff", "is_superuser", "is_active", "is_verified")
	search_fields = ("email", "first_name", "last_name", "organization")
	fieldsets = (
		(None, {"fields": ("email", "password")} ),
		(_("Personal info"), {"fields": ("first_name", "last_name", "organization", "phone", "bio", "role")} ),
		(_("Permissions"), {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions", "is_verified")} ),
		(_("Important dates"), {"fields": ("last_login", "date_joined")} ),
	)
	add_fieldsets = (
		(None, {
			"classes": ("wide",),
			"fields": ("email", "password1", "password2", "first_name", "last_name", "role", "organization", "is_verified"),
		}),
	)
	readonly_fields = ("last_login", "date_joined")
