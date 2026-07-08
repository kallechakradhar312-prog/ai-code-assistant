from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.llm.model_manager import model_manager

router = APIRouter()

class CompletionRequest(BaseModel):
    prompt: str
    model: Optional[str] = None
    temperature: Optional[float] = None
    max_tokens: Optional[int] = None
    language: Optional[str] = None

class CompletionResponse(BaseModel):
    text: str
    usage: Optional[dict] = None

@router.post("/")
async def complete(request: CompletionRequest):
    try:
        # Add language context if provided
        full_prompt = request.prompt
        if request.language:
            full_prompt = f"Language: {request.language}\n\n{request.prompt}"
        
        response = await model_manager.generate(
            prompt=full_prompt,
            model=request.model,
            temperature=request.temperature,
            max_tokens=request.max_tokens
        )
        
        # Extract generated text
        if isinstance(response, list) and len(response) > 0:
            generated = response[0].get("generated_text", "") if isinstance(response[0], dict) else ""
        elif isinstance(response, dict):
            generated = response.get("generated_text", "")
        else:
            generated = ""
        
        return CompletionResponse(text=generated, usage=response.get("usage") if isinstance(response, dict) else None)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))