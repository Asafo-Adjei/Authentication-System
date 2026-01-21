from django.db import models
from django.contrib.auth.models import AbstractUser #AbstractUser is used to extend the already existing user model while AbstractBaseUser 
                                                     #is used to create an entire new user from scratch (check django documentation)
from django.contrib.auth.base_user import BaseUserManager #This allows us to manage super users and normal users to create usernames without creating separate user management

from django_rest_passwordreset.signals import reset_password_token_created #meant to handle some of the password token
from django.dispatch import receiver #reacts to signals in django and generates a response (or returns a function) accordingly
from django.urls import reverse
from django.template.loader import render_to_string
from django.core.mail import EmailMultiAlternatives
from django.utils.html import strip_tags
from django.conf import settings



#CREATING A USER MODEL

class CustomUserManager(BaseUserManager): #The class for managing super users and normal users
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('Email is a required field')
        
        email = self.normalize_email(email) #This gathers the email and gets it normalized. ie Lowercasing the domain part of the email address for consistency
        user = self.model(email=email, **extra_fields)  #the email is set to be the username
        user.set_password(password)
        user.save(using=self._db) #"using=self._db" is used to ensure consistency and making sure not to ignore custom DB routers. It is a good practice
        return user 

    
    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(email, password, **extra_fields)
        

class CustomUser(AbstractUser):
    email = models.EmailField(max_length=200, unique=True) 
    birthday = models.DateField(null=True, blank=True)
    username = models.CharField(max_length=200, null=True, blank=True)

    objects= CustomUserManager() #This line tells django to use the CustomUserManager and not the scripts django has by default

    USERNAME_FIELD = 'email'  #This line is to specify that the enail is being used as the username
    REQUIRED_FIELDS = []      #When listing the required fields, the username and password fields should not be added because they are required by default

    

#LOGIC FOR RESET PASSWORD

@receiver(reset_password_token_created)
def password_reset_token_created(reset_password_token, *args, **kwargs):
    sitelink = "http://localhost:5173/"
    token = "{}".format(reset_password_token.key)
    full_link = str(sitelink)+str("password-reset/")+str(token)

    print(full_link)
    print(token)

    #all the things in "context" are what will be sent to the user's email
    context = {
        'full_link': full_link,         #the link gathered from here will be passed in the email.html template at the "www.example.com"
        'email_address': reset_password_token.user.email    #the user's email will be passed in the template file as well so the message sent is tailored to the user
    }

    html_message = render_to_string("backend/email.html", context = context)
    plain_message = strip_tags(html_message)  #strip_tags makes sure no html tags are present in message

    msg = EmailMultiAlternatives(
        subject= "Request for resseting password for {title}".format(title = reset_password_token.user.email),
        body = plain_message,
        from_email = settings.EMAIL_HOST_USER,
        to = [reset_password_token.user.email]
    )

    msg.attach_alternative(html_message, "text/html") 
    msg.send()

    # try:
    #     msg.send()
    # except Exception as e:
    #     print(" Email sending failed:", e)
    #     # Prevent server crash — simply return instead of raising an error
    #     return