from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from app.llm.model_manager import model_manager

router = APIRouter()

class CodeReviewRequest(BaseModel):
    code: str
    language: str
    model: Optional[str] = None

class ReviewComment(BaseModel):
    line: int
    severity: str  # "error", "warning", "info"
    message: str
    suggestion: Optional[str] = None

class CodeReviewResponse(BaseModel):
    comments: List[ReviewComment]
    summary: str

@router.post("/")
async def review_code(request: CodeReviewRequest):
    try:
        prompt = f"""Please review the following {request.language} code and provide feedback:

```
{request.code}
```

Provide:
1. Line-by-line comments with severity (error/warning/info)
2. A summary of the code quality
3. Suggestions for improvement

Format your response as JSON with 'comments' and 'summary' fields."""
        
        response = await model_manager.generate(
            prompt=prompt,
            model=request.model,
            temperature=0.3,
            max_tokens=1024
        )
        
        # Parse the response
        import json
        try:
            if isinstance(response, list) and len(response) > 0:
                first_item = response[0]
                if isinstance(first_item, dict):
                    result = json.loads(first_item.get("generated_text", "{}"))
                else:
                    result = {}
            elif isinstance(response, dict):
                result = json.loads(response.get("generated_text", "{}"))
            else:
                result = {}
            
            return CodeReviewResponse(
                comments=[ReviewComment(**c) for c in result.get("comments", [])],
                summary=result.get("summary", "")
            )
        except (json.JSONDecodeError, KeyError):
            # Return a simple response if parsing fails
            summary_text = ""
            if isinstance(response, dict):
                summary_text = response.get("generated_text", "Review completed")
            return CodeReviewResponse(
                comments=[],
                summary=summary_text
            )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))