from django.contrib import admin
from .models import Reel, Social, Poster, Project, Testimonial, Milestone, ContactChannel


# -------------------------
# REEL
# -------------------------
@admin.register(Reel)
class ReelAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'reach', 'engagement', 'safe_video')
    search_fields = ('title', 'category')

    def safe_video(self, obj):
        try:
            if obj.video:
                return getattr(obj.video, 'url', str(obj.video))
            if obj.link:
                return obj.link
        except Exception:
            return "No Video"
        return "No Video"

    safe_video.short_description = "Video"


# -------------------------
# SOCIAL
# -------------------------
@admin.register(Social)
class SocialAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'reach', 'engagement')
    search_fields = ('title', 'category')


# -------------------------
# POSTER
# -------------------------
@admin.register(Poster)
class PosterAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'reach', 'engagement', 'safe_image')
    search_fields = ('title', 'category')

    def safe_image(self, obj):
        try:
            if obj.image:
                return obj.image.url
        except Exception:
            return "No Image"
        return "No Image"

    safe_image.short_description = "Image"


# -------------------------
# PROJECT
# -------------------------
@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'techStack', 'safe_thumbnail')
    search_fields = ('title', 'techStack')

    def safe_thumbnail(self, obj):
        try:
            if obj.thumbnail:
                return obj.thumbnail.url
        except:
            return "No Image"
        return "No Image"

    safe_thumbnail.short_description = "Thumbnail"


# -------------------------
# TESTIMONIAL
# -------------------------
@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'role')
    search_fields = ('name', 'role')


# -------------------------
# MILESTONE
# -------------------------
@admin.register(Milestone)
class MilestoneAdmin(admin.ModelAdmin):
    list_display = ('year', 'role', 'company', 'order')
    list_editable = ('order',)
    search_fields = ('role', 'company')


# -------------------------
# CONTACT CHANNEL
# -------------------------
@admin.register(ContactChannel)
class ContactChannelAdmin(admin.ModelAdmin):
    list_display = ('name', 'value', 'icon_name', 'order')
    list_editable = ('order',)
    search_fields = ('name', 'value')