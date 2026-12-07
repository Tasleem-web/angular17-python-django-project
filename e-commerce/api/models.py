from django.db import models


# Create your models here.
class UploadedImage(models.Model):
    image_data = models.BinaryField()
    image_type = models.CharField(max_length=50)
    uploaded_at = models.DateTimeField(auto_now_add=True)


class Item(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    image = models.ForeignKey(
        UploadedImage,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='items'
    )

    def __str__(self):
        return self.name
