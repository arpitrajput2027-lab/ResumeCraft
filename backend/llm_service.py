import os
from langchain_groq import ChatGroq
from langchain_google_genai import ChatGoogleGenerativeAI
from schemas import ResumeExtractionSchema
from langchain_core.prompts import ChatPromptTemplate
import os
from dotenv import load_dotenv

# Explicitly load .env from the backend directory
env_path = os.path.join(os.path.dirname(__file__), ".env")
load_dotenv(dotenv_path=env_path)
def extract_resume_data(text: str) -> ResumeExtractionSchema:
    """
    Extracts structured data from raw resume text using Groq with Gemini as a fallback.
    """
    # Primary model (Groq - fast, Llama 3)
    groq_llm = ChatGroq(
        model=os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile"),
        temperature=0.1,
    )
    
    # Fallback model (Gemini)
    gemini_llm = ChatGoogleGenerativeAI(
        model=os.getenv("GOOGLE_MODEL", "gemini-2.0-flash"),
        temperature=0.1,
    )

    # Wrap models with structured output
    primary_structured = groq_llm.with_structured_output(ResumeExtractionSchema)
    fallback_structured = gemini_llm.with_structured_output(ResumeExtractionSchema)

    # Configure fallback
    model_with_fallback = primary_structured.with_fallbacks([fallback_structured])
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an expert resume parser. Extract all relevant information from the provided resume text into the required structured format. Be accurate and preserve the original meaning. If some information is missing, use reasonable defaults or leave it empty as specified by the schema."),
        ("human", "Here is the resume text:\n\n{text}")
    ])
    
    chain = prompt | model_with_fallback
    
    try:
        result = chain.invoke({"text": text})
        return result
    except Exception as e:
        print(f"Error during LLM extraction: {e}")
        raise e
