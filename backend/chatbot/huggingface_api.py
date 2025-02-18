# # from transformers import pipeline




# import ssl
# import certifi
# from transformers import pipeline

# ssl_context = ssl.create_default_context(cafile=certifi.where())

# chatbot_pipeline = pipeline(
#     "text2text-generation",
#     model="facebook/blenderbot-400M-distill",
#     trust_remote_code=True
# )


# # Load a free chatbot model from Hugging Face
# # chatbot_pipeline = pipeline("text-generation", model="microsoft/DialoGPT-small")
# # chatbot_pipeline = pipeline("conversational", model="facebook/blenderbot-400M-distill")
# # chatbot_pipeline = pipeline("text2text-generation", model="facebook/blenderbot-400M-distill")


# def get_chatbot_response(user_input):
#     response = chatbot_pipeline(user_input, max_length=100, do_sample=True)
#     return response[0]["generated_text"]


import ssl
import certifi
from transformers import pipeline

# Ensure SSL works correctly
ssl_context = ssl.create_default_context(cafile=certifi.where())

try:
    # Load chatbot model from Hugging Face
    chatbot_pipeline = pipeline(
        "text2text-generation",
        model="facebook/blenderbot-400M-distill",
        trust_remote_code=True
    )
    print("Model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    chatbot_pipeline = None  # Prevent further errors if model fails to load

def get_chatbot_response(user_input):
    if chatbot_pipeline is None:
        return "Error: Chatbot model is not available."
    
    try:
        response = chatbot_pipeline(user_input, max_length=100, do_sample=True)
        return response[0]["generated_text"]
    except Exception as e:
        return f"Error generating response: {e}"