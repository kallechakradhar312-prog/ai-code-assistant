from typing import List, Dict, Any
from app.llm.model_manager import model_manager

class ReviewAgent:
    def __init__(self):
        self.name = "review_agent"
    
    async def review(self, code: str, language: str = "python") -> str:
        """Review code for quality and best practices"""
        prompt = f"""Review the following {language} code for:
1. Code quality and best practices
2. Potential bugs and issues
3. Performance improvements
4. Security concerns
5. Readability and maintainability

Code:
```
{code}
```

Provide a detailed review with suggestions."""
        
        response = await model_manager.chat(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3
        )
        
        return response.get("message", {}).get("content", "") if isinstance(response, dict) else ""