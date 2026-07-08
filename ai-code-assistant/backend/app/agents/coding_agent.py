from typing import List, Dict, Any
from app.llm.model_manager import model_manager

class CodingAgent:
    def __init__(self):
        self.name = "coding_agent"
    
    async def generate(self, prompt: str, language: str = "python", context: str = "") -> str:
        """Generate code based on prompt and optional context"""
        full_prompt = f"Generate {language} code:\n\n{prompt}"
        if context:
            full_prompt = f"Context:\n{context}\n\n{full_prompt}"
        
        response = await model_manager.generate(
            prompt=full_prompt,
            temperature=0.7,
            max_tokens=2048
        )
        
        return response.get("generated_text", "") if isinstance(response, dict) else ""
    
    async def explain(self, code: str, language: str = "python") -> str:
        """Explain code"""
        prompt = f"Explain the following {language} code:\n\n```\n{code}\n```"
        
        response = await model_manager.chat(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3
        )
        
        return response.get("message", {}).get("content", "") if isinstance(response, dict) else ""
    
    async def debug(self, code: str, error: str = "", language: str = "python") -> str:
        """Debug code and find/fix issues"""
        prompt = f"Debug the following {language} code"
        if error:
            prompt += f"\n\nError: {error}"
        prompt += f"\n\nCode:\n```\n{code}\n```"
        
        response = await model_manager.chat(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3
        )
        
        return response.get("message", {}).get("content", "") if isinstance(response, dict) else ""