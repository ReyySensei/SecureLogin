from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


class CustomUserAdmin(admin.ModelAdmin):
    model = User
    list_display = ['username', 'email', 'phone', 'is_active', 'is_admin', 'created_at']
    list_filter = ['is_active', 'is_admin']
    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Personal Info', {'fields': ('email', 'phone')}),
        ('Permissions', {'fields': ('is_active', 'is_admin')}),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('username', 'email', 'phone', 'password'),
        }),
    )
    search_fields = ['username', 'email']
    ordering = ['username']


admin.site.register(User, CustomUserAdmin)