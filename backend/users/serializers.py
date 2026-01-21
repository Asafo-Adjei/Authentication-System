from rest_framework import serializers
from .models import *
from django.contrib.auth import get_user_model
User = get_user_model()

#Creating Serializer for LogIn
class LoginSerializer(serializers.Serializer):     #To get the data from the frontend in the json format and make sure it is in a format django can actually read for authentication
    email = serializers.EmailField()
    password = serializers.CharField()

    def to_representation(self, instance):   #This function is meant to keep the password hidden so it's not exposed by the api, when it returns a response after creating a user
        ret = super().to_representation(instance)
        ret.pop('password', None)
        return ret

 
   
#Creating Serializer For Registration
class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'password')
        extra_kwargs = {'password' : {'write_only' : True}} #The kwargs is meant to keep the password hidden so it's not exposed by the api, 
                                                            #when it returns a response after creating a user



 #  Check if the email already exists in the database.    
    # def validate_email(self, value):
       
    #     if User.objects.filter(email=value).exists():
    #         raise serializers.ValidationError("A user with this email already exists.")
    #     return value


    def create(self, validated_data):
        user = User.objects.create_user(**validated_data) #what this means is we want to create a new user in the model and we want to use the "create_user" function to do that.
                                                            #we can see the "create_user" function in the models.py file in the "CustomUserManager "class. The "validated_data" is meant to encrypt the password and make sure it is not stored as a string
        return user