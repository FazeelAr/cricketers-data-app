from rest_framework.serializers import ModelSerializer
from .models import Cricketer


class CricketerSerializer(ModelSerializer):
    class Meta:
        model = Cricketer
        fields = '__all__'

        