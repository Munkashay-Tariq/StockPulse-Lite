
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from rag_service import ask_ollama

router = APIRouter(prefix="/chat", tags=["Chatbot"])


class ChatRequest(BaseModel):
    question: str


@router.post("/")
def chat(request: ChatRequest):
    if not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty")

    try:
        answer = ask_ollama(request.question)
        return {"question": request.question, "answer": answer}
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
