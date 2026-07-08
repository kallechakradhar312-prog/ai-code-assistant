import httpx
import json
from typing import List, Dict, Any, Optional
from app.config.settings import settings

class HuggingFaceClient:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "https://api-inference.huggingface.co/models"
        self.headers = {
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json"
        }
    
    async def generate(
        self,
        model: str,
        prompt: str,
        max_tokens: int = 2048,
        temperature: float = 0.7,
        **kwargs
    ) -> Dict[str, Any]:
        """Generate text using Hugging Face Inference API"""
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/{model}",
                headers=self.headers,
                json={
                    "inputs": prompt,
                    "parameters": {
                        "max_new_tokens": max_tokens,
                        "temperature": temperature,
                        "return_full_text": False,
                        **kwargs
                    }
                },
                timeout=60.0
            )
            response.raise_for_status()
            return response.json()
    
    async def chat(
        self,
        model: str,
        messages: List[Dict[str, str]],
        max_tokens: int = 2048,
        temperature: float = 0.7,
        **kwargs
    ) -> Dict[str, Any]:
        """Chat completion using Hugging Face Inference API"""
        # Convert messages to a single prompt for non-chat models
        prompt = self._format_messages(messages)
        
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(
                    f"{self.base_url}/{model}",
                    headers=self.headers,
                    json={
                        "inputs": prompt,
                        "parameters": {
                            "max_new_tokens": max_tokens,
                            "temperature": temperature,
                            "return_full_text": False,
                            **kwargs
                        }
                    },
                    timeout=60.0
                )
                response.raise_for_status()
                result = response.json()
                
                # Format response as chat message
                if isinstance(result, list):
                    generated_text = result[0].get("generated_text", "")
                else:
                    generated_text = result.get("generated_text", "")
                
                return {
                    "message": {
                        "role": "assistant",
                        "content": generated_text
                    },
                    "usage": {
                        "prompt_tokens": len(prompt.split()),
                        "completion_tokens": len(generated_text.split())
                    }
                }
        except Exception as e:
            # Return a mock response for testing if API fails
            return {
                "message": {
                    "role": "assistant",
                    "content": f"AI Assistant: I received your message. The Hugging Face API call failed with: {str(e)}. This is a fallback response."
                },
                "usage": {"prompt_tokens": 0, "completion_tokens": 0}
            }
    
    def _format_messages(self, messages: List[Dict[str, str]]) -> str:
        """Format chat messages into a single prompt"""
        formatted = ""
        for msg in messages:
            role = msg.get("role", "user")
            content = msg.get("content", "")
            if role == "user":
                formatted += f"User: {content}\n"
            elif role == "assistant":
                formatted += f"Assistant: {content}\n"
            elif role == "system":
                formatted += f"System: {content}\n"
        formatted += "Assistant: "
        return formatted

# Default client instance
hf_client = HuggingFaceClient(settings.HF_API_KEY)