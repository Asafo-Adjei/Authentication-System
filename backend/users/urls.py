
from django.contrib import admin
from django.urls import path
from rest_framework.routers import DefaultRouter  #using the router of rest framework to set the paths the location of the registration request in view.py should be sent to
from .views import *

router = DefaultRouter()
router.register('register', RegisterViewset, basename='register' ) # the parameters in this function are('url page you want to go to', 'view we want to use in views.py', then the basename)
router.register('login', LoginViewset, basename='login' ) # the parameters in this function are('url page you want to go to', 'view we want to use in views.py', then the basename)
router.register('users', UserViewset, basename='users' )
urlpatterns = router.urls  #this automatically creates links for other views so we don't have to create it manually



