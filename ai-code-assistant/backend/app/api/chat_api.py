from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.llm.model_manager import model_manager

router = APIRouter()

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    model: Optional[str] = None
    temperature: Optional[float] = None
    max_tokens: Optional[int] = None

class ChatResponse(BaseModel):
    message: ChatMessage
    usage: Optional[dict] = None

@router.post("/")
async def chat(request: ChatRequest):
    try:
        # Convert ChatMessage models to dict format
        messages = [{"role": msg.role, "content": msg.content} for msg in request.messages]
        response = await model_manager.chat(
            messages=messages,
            model=request.model,
            temperature=request.temperature,
            max_tokens=request.max_tokens
        )
        return ChatResponse(message=response["message"], usage=response.get("usage"))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
