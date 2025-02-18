from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .huggingface_api import get_chatbot_response
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.contrib.auth.models import User
from rest_framework import status
# Create your views here.

@api_view(['POST'])
def register(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if User.objects.filter(username=username).exists():
        return Response({"error": "User already exists"}, status=400)
    
    user = User.objects.create_user(username=username, password=password)
    return Response({"message": "User registered successfully"}, status=201)


@api_view(['POST'])
def chat(request):
    user_input = request.data.get("message")
    if not user_input:
        return Response({"error": "Message is required"}, status=400)
    
    response_text = get_chatbot_response(user_input)
    return Response({"response": response_text})






