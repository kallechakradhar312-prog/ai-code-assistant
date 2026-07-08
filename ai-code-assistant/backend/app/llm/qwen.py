from app.llm.huggingface import HuggingFaceClient
from app.config.settings import settings

class QwenModel(HuggingFaceClient):
    """Qwen model integration through Hugging Face API"""
    
    def __init__(self, api_key: str = ""):
        super().__init__(api_key if api_key else settings.HF_API_KEY)
        self.model_name = "Qwen/Qwen2.5-Coder-14B-Instruct"
    
    async def chat_with_qwen(self, messages, **kwargs):
        """Chat with Qwen model"""
        return await super().chat(
            model=self.model_name,
            messages=messages,
            **kwargs
        )
    
    async def generate_with_qwen(self, prompt, **kwargs):
        """Generate text with Qwen model"""
        return await super().generate(
            model=self.model_name,
            prompt=prompt,
            **kwargs
        )
