# tasks/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
# from .views import ItemViewSet
from .views import item_list_create, item_detail, upload_image

router = DefaultRouter(trailing_slash=False)
# router.register(r'items', item_list_create)

urlpatterns = [
    path('', include(router.urls)),
    path('upload-image/', upload_image, name='upload-image'),
    path('items', item_list_create, name='item-list-create'),
    path('items/upload-image/', upload_image, name='item-image-upload'),
    path('items/<int:pk>/', item_detail, name='item-detail'),
]
