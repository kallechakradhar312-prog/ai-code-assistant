import os
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import field_validator, ValidationInfo

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")
    
    # Hugging Face API
    HF_API_KEY: str = ""
    
    # Model Configuration
    MODEL: str = "Qwen/Qwen2.5-Coder-7B-Instruct"
    MODEL_TEMPERATURE: float = 0.7
    MODEL_MAX_TOKENS: int = 2048
    
    # Vector Database
    VECTOR_DB: str = "chromadb"
    CHROMA_PERSIST_DIR: str = "./vector_database/chroma"
    
    # GitHub
    GITHUB_TOKEN: str = ""
    
    # Google
    GOOGLE_API_KEY: str = ""
    
    # Kaggle
    KAGGLE_USERNAME: str = ""
    KAGGLE_KEY: str = ""
    
    # MCP
    MCP_ENABLED: bool = True
    MCP_SERVER_URL: str = "http://localhost:8000/mcp"
    
    # Backend
    BACKEND_HOST: str = "0.0.0.0"
    BACKEND_PORT: int = 8000
    
    # Debug - use a different name to avoid conflict with system env var
    DEBUG_MODE: bool = True
    
    @field_validator('DEBUG_MODE', mode='before')
    @classmethod
    def parse_debug_mode(cls, v):
        if isinstance(v, bool):
            return v
        if isinstance(v, str):
            return v.lower() in ("true", "1", "yes", "on")
        return True

settings = Settings()