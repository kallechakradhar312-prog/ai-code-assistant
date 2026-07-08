import pytest
from app.llm.huggingface import HuggingFaceClient
from app.llm.model_manager import ModelManager

def test_huggingface_client_init():
    client = HuggingFaceClient("test_key")
    assert client.api_key == "test_key"
    assert client.base_url == "https://api-inference.huggingface.co/models"

def test_model_manager_init():
    manager = ModelManager()
    assert manager.default_model is not None

@pytest.mark.asyncio
async def test_chat_format():
    client = HuggingFaceClient("test_key")
    messages = [{"role": "user", " content": "Hello"}]
    formatted = client._format_messages(messages)
    assert "User: Hello" in formatted
    assert "Assistant:" in formatted