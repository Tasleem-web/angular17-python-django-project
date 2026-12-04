from rest_framework import serializers
from .models import Item


class ItemSerialize(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = ['id', 'name', 'description', 'created_at']
