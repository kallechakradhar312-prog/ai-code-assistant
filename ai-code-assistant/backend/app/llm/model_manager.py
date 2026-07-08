from typing import List, Dict, Any, Optional
from app.llm.huggingface import hf_client
from app.config.settings import settings

class ModelManager:
    def __init__(self):
        self.hf_client = hf_client
        self.default_model = settings.MODEL
    
    async def chat(
        self,
        messages: List[Dict[str, str]],
        model: Optional[str] = None,
        temperature: Optional[float] = None,
        max_tokens: Optional[int] = None
    ) -> Dict[str, Any]:
        """Chat with the AI model"""
        model_name = model or self.default_model
        temp = temperature or settings.MODEL_TEMPERATURE
        tokens = max_tokens or settings.MODEL_MAX_TOKENS
        
        return await self.hf_client.chat(
            model=model_name,
            messages=messages,
            max_tokens=tokens,
            temperature=temp
        )
    
    async def generate(
        self,
        prompt: str,
        model: Optional[str] = None,
        temperature: Optional[float] = None,
        max_tokens: Optional[int] = None,
        **kwargs
    ) -> Dict[str, Any]:
        """Generate text with the AI model"""
        model_name = model or self.default_model
        temp = temperature or settings.MODEL_TEMPERATURE
        tokens = max_tokens or settings.MODEL_MAX_TOKENS
        
        return await self.hf_client.generate(
            model=model_name,
            prompt=prompt,
            max_tokens=tokens,
            temperature=temp,
            **kwargs
        )

# Global model manager instance
model_manager = ModelManager()