from typing import List, Dict, Any
from app.llm.model_manager import model_manager

class DebuggingAgent:
    def __init__(self):
        self.name = "debugging_agent"
    
    async def analyze(self, code: str, error: str = "", language: str = "python") -> str:
        """Analyze code for potential bugs"""
        prompt = f"Analyze the following {language} code for bugs"
        if error:
            prompt += f"\n\nError message: {error}"
        prompt += f"\n\nCode:\n```\n{code}\n```\n\nProvide a detailed analysis and fix suggestions."
        
        response = await model_manager.chat(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3
        )
        
        return response.get("message", {}).get("content", "") if isinstance(response, dict) else ""
    
    async def fix(self, code: str, error: str = "", language: str = "python") -> str:
        """Fix bugs in code"""
        prompt = f"Fix the following {language} code"
        if error:
            prompt += f"\n\nError: {error}"
        prompt += f"\n\nCode:\n```\n{code}\n```\n\nProvide the fixed code with explanations."
        
        response = await model_manager.chat(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3
        )
        
        return response.get("message", {}).get("content", "") if isinstance(response, dict) else ""