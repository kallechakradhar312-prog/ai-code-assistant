import httpx
import asyncio

async def test_api():
    async with httpx.AsyncClient() as client:
        # Test health
        r = await client.get("http://localhost:8000/health")
        print(f"Health: {r.json()}")
        
        # Test chat
        r = await client.post(
            "http://localhost:8000/api/chat/",
            json={"messages": [{"role": "user", "content": "Hello!"}]}
        )
        print(f"Chat: {r.json()}")

if __name__ == "__main__":
    asyncio.run(test_api())