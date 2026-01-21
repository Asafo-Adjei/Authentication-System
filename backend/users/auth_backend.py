#writing an authentication logic so we can actually login because without the authentication logic, login is not possible
#Django usually has an authentication function but since we used the email field as a username in our custom user model the authenticate function wil no longer work as intended

#After typing this logic in this file, we tell django to use this authenticate logic, not the one built into it, and we do that by stating the url of this file in "settings.py"

from django.contrib.auth import get_user_model
User = get_user_model()

class EmailAuthBackend:
    def authenticate(self, request, email = None, password = None):
        try:
            user = User.objects.get(email = email)  #compare the email in the database to the email the user is trying to request
            if user.check_password(password):
                return user
        except User.DoesNotExist:
            return None
        
    def get_user(self, user_id):
        try:
            return User.objects.get(pk = user_id)
        except User.DoesNotExist:
            return None