from django.shortcuts import render
from rest_framework import viewsets, permissions
from .serializers import *
from .models import *
from rest_framework.response import Response
from django.contrib.auth import get_user_model, authenticate
from knox.models import AuthToken

User = get_user_model()


#Creating a Viewset for Login
class LoginViewset(viewsets.ViewSet):
    permission_classes = [permissions.AllowAny]  #"permission_classes" tell us who can actually trigger this register feature
    serializer_class = LoginSerializer

    def create(self, request):
        serializer = self.serializer_class(data = request.data) #using the serializer and the data that comes in from our request
        if serializer.is_valid():
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']

            user = authenticate(request, email = email, password = password)

            if user:          #the code here means if the user is authenticated, a token should be created for the user online
                _, token = AuthToken.objects.create(user)
                return Response(
                    {
                        "user": self.serializer_class(user).data,
                        "token": token
                    }
                )
            else:
                return Response({"error" : "Invalid credentials"}, status = 401)


#Creating a viewset for registration, ie creating, updating, deleting or retrieving info. about users
class RegisterViewset(viewsets.ViewSet):
    permission_classes = [permissions.AllowAny]  #"permission_classes" tell us who can actually trigger this register feature
    queryset = User.objects.all() #This means get all the users from the database and store them in a queryset named queryset
    serializer_class = RegisterSerializer  #"RegisterSerializer" is created in our serializer.py

    def create(self, request):
        serializer = self.serializer_class(data = request.data) #using the serializer and the data that comes in from our request
        if serializer.is_valid():   #checking what input being received is valid before saving it
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)
        


#Creating a viewset for the users
#After creating it, create a route in urls.py of the app folder
class UserViewset(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]  #"permission_classes" tell us who can actually trigger the user features
    queryset = User.objects.all() #This means get all the users from the database and store them in a queryset named queryset
    serializer_class = RegisterSerializer  #"RegisterSerializer" is created in our serializer.py

    def list(self, request):
        queryset = User.objects.all() #This means get all the users from the database and store them in a queryset named queryset
        serializer = self.serializer_class(queryset, many = True) #we want to get the data from our query set, and the data can be many
        return Response(serializer.data)