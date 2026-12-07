# from io import BytesIO
#
# from django.core.files.uploadedfile import SimpleUploadedFile
# from django.test import TestCase
# from PIL import Image
#
# from .serializers import ImageUploadSerializer, ItemSerialize
#
#
# class ItemImageSerializerTests(TestCase):
#     def test_uploaded_image_id_can_be_attached_to_item(self):
#         image_buffer = BytesIO()
#         Image.new('RGB', (1, 1)).save(image_buffer, format='PNG')
#         image_file = SimpleUploadedFile(
#             'item.png',
#             image_buffer.getvalue(),
#             content_type='image/png',
#         )
#
#         upload_serializer = ImageUploadSerializer(data={'image': image_file})
#         self.assertTrue(upload_serializer.is_valid(), upload_serializer.errors)
#         uploaded_image = upload_serializer.save()
#         self.assertEqual(upload_serializer.data['id'], uploaded_image.id)
#
#         item_serializer = ItemSerialize(
#             data={
#                 'name': 'Test item',
#                 'description': 'Test description',
#                 'image_id': uploaded_image.id,
#             }
#         )
#         self.assertTrue(item_serializer.is_valid(), item_serializer.errors)
#         item = item_serializer.save()
#
#         self.assertEqual(item.image_id, uploaded_image.id)
#         self.assertTrue(item_serializer.data['image_base64'].startswith('data:image/png;base64,'))
