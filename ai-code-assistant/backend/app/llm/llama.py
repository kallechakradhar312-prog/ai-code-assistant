from app.llm.huggingface import HuggingFaceClient
from app.config.settings import settings

class LlamaModel(HuggingFaceClient):
    """Llama model integration through Hugging Face API"""
    
    def __init__(self, api_key: str = ""):
        super().__init__(api_key if api_key else settings.HF_API_KEY)
        self.model_name = "meta-llama/Llama-3.3-70B-Instruct"
    
    async def chat_with_llama(self, messages, **kwargs):
        """Chat with Llama model"""
        return await super().chat(
            model=self.model_name,
            messages=messages,
            **kwargs
        )
    
    async def generate_with_llama(self, prompt, **kwargs):
        """Generate text with Llama model"""
        return await super().generate(
            model=self.model_name,
            prompt=prompt,
            **kwargs
        )