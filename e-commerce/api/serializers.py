import base64

from rest_framework import serializers
from .models import Item, UploadedImage


class ImageUploadSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    image = serializers.ImageField(write_only=True)
    image_base64 = serializers.SerializerMethodField(read_only=True)

    def get_image_base64(self, obj):
        if obj.image_data and obj.image_type:
            encoded = base64.b64encode(obj.image_data).decode('utf-8')
            return f"data:{obj.image_type};base64,{encoded}"
        return None

    def create(self, validated_data):
        uploaded_file = validated_data['image']
        uploaded_file.seek(0)
        return UploadedImage.objects.create(
            image_data=uploaded_file.read(),
            image_type=uploaded_file.content_type
        )


class ItemSerialize(serializers.ModelSerializer):
    image_id = serializers.PrimaryKeyRelatedField(
        source='image',
        queryset=UploadedImage.objects.all(),
        required=False,
        allow_null=True,
        write_only=True,
    )
    image_base64 = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Item
        fields = ['id', 'name', 'description', 'image', 'image_base64', 'created_at']

    def get_image_base64(self, obj):
        if obj.image and obj.image.image_data and obj.image.image_type:
            encoded = base64.b64encode(obj.image.image_data).decode('utf-8')
            return f"data:{obj.image.image_type};base64,{encoded}"
        return None
