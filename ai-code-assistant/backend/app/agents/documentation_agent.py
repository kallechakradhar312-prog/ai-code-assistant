from typing import List, Dict, Any
from app.llm.model_manager import model_manager

class DocumentationAgent:
    def __init__(self):
        self.name = "documentation_agent"
    
    async def generate_docs(self, code: str, language: str = "python", style: str = "markdown") -> str:
        """Generate documentation for code"""
        prompt = f"""Generate {style} documentation for the following {language} code:

```
{code}
```

Include:
1. Function/class descriptions
2. Parameter documentation
3. Return value documentation
4. Usage examples
5. Any important notes"""
        
        response = await model_manager.chat(
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3
        )
        
        return response.get("message", {}).get("content", "") if isinstance(response, dict) else ""