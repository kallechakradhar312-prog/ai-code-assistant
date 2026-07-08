import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config.settings import settings
from app.api.chat_api import router as chat_router
from app.api.completion_api import router as completion_router
from app.api.code_review_api import router as review_router
from app.api.rag_api import router as rag_router

app = FastAPI(
    title="AI Code Assistant API",
    description="A private GitHub Copilot alternative with advanced AI capabilities",
    version="0.1.0"
)

# CORS middleware for VS Code extension
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(chat_router, prefix="/api/chat", tags=["chat"])
app.include_router(completion_router, prefix="/api/completion", tags=["completion"])
app.include_router(review_router, prefix="/api/review", tags=["review"])
app.include_router(rag_router, prefix="/api/rag", tags=["rag"])

@app.get("/")
async def root():
    return {"message": "AI Code Assistant API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.BACKEND_HOST,
        port=settings.BACKEND_PORT,
         reload=settings.DEBUG_MODE
    )