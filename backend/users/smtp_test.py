# import smtplib, os

# email = os.environ.get("AUTH_EMAIL")
# password = os.environ.get("AUTH_PASSWORD")

# try:
#     server = smtplib.SMTP("smtp.gmail.com", 587)
#     server.starttls()
#     server.login(email, password)
#     print("SMTP login SUCCESS")
# except Exception as e:
#     print("SMTP login FAILED:", e)


import smtplib

try:
    server = smtplib.SMTP('smtp.gmail.com', 587, timeout=10)
    server.starttls()
    print("Connection successful!")
    server.quit()
except Exception as e:
    print("Connection failed:", e)
