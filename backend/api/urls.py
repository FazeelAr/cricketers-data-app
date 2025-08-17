from django.urls import path, include
from . import views
from rest_framework.routers import DefaultRouter


router = DefaultRouter()

router.register('', views.CricketerView, basename='cricketer')

urlpatterns = [
    path('cricketer/', include(router.urls)),
]
