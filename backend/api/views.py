from django.shortcuts import render
from .models import Cricketer
from .serilizers import CricketerSerializer
from rest_framework.viewsets import ModelViewSet
from django_filters.rest_framework import DjangoFilterBackend
from .pagination import MyPagiantion


class CricketerView(ModelViewSet):
    queryset = Cricketer.objects.all()
    serializer_class = CricketerSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['speciality']
    pagination_class = MyPagiantion

    