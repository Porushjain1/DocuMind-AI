import os
from langchain_google_genai import ChatGoogleGenerativeAI

def get_llm(streaming=False):
    api_key = os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise ValueError("GOOGLE_API_KEY environment variable not set")
    
    llm = ChatGoogleGenerativeAI(
        model="gemini-2.5-flash",
        temperature=0.3,
        google_api_key=api_key,
        streaming=streaming,
    )
    return llm
