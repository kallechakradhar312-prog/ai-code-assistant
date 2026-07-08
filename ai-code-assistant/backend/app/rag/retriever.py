from typing import List, Dict, Any
from app.rag.vector_store import VectorStore

class CodeRetriever:
    def __init__(self, collection_name: str = "codebase"):
        self.vector_store = VectorStore(collection_name)
    
    def retrieve(self, query: str, top_k: int = 5) -> List[Dict[str, Any]]:
        """Retrieve relevant code snippets for a query"""
        return self.vector_store.query(query, n_results=top_k)
    
    def format_context(self, results: List[Dict[str, Any]]) -> str:
        """Format retrieved results as context for LLM"""
        context = "Relevant code snippets:\n\n"
        for i, result in enumerate(results):
            context += f"--- Snippet {i+1} (from {result.get('source', 'unknown')}) ---\n"
            context += result.get("content", "")
            context += "\n\n"
        return context