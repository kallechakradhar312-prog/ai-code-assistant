from pydantic import BaseModel
from typing import Optional

class ModelConfig(BaseModel):
    name: str = "qwen2.5-coder"
    temperature: float = 0.7
    max_tokens: int = 2048
    top_p: float = 0.95
    frequency_penalty: float = 0.0
    presence_penalty: float = 0.0

# Default model configurations
MODEL_CONFIGS = {
    "qwen2.5-coder": ModelConfig(
        name="Qwen/Qwen2.5-Coder-14B-Instruct",
        temperature=0.7,
        max_tokens=2048
    ),
    "qwen3-coder": ModelConfig(
        name="Qwen/Qwen3-Coder-32B-Instruct",
        temperature=0.7,
        max_tokens=2048
    ),
    "llama-3.1": ModelConfig(
        name="meta-llama/Llama-3.1-70B-Instruct",
        temperature=0.7,
        max_tokens=2048
    ),
    "llama-3.3": ModelConfig(
        name="meta-llama/Llama-3.3-70B-Instruct",
        temperature=0.7,
        max_tokens=2048
    )
}