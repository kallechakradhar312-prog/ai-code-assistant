from typing import List, Dict, Any
from app.rag.embeddings import CodeEmbeddings

class VectorStore:
    def __init__(self, collection_name: str = "codebase"):
        self.embeddings = CodeEmbeddings()
        self.collection = self.embeddings.get_or_create_collection(collection_name)
    
    def add_documents(self, documents: List[Dict[str, Any]], ids: List[str] = None):
        """Add documents to the vector store"""
        if ids is None:
            ids = [f"doc_{i}" for i in range(len(documents))]
        else:
            ids = list(ids)
        
        self.collection.add(
            ids=ids,
            documents=[doc.get("content", "") for doc in documents],
            metadatas=[doc.get("metadata", {}) for doc in documents]
        )
    
    def query(self, query_text: str, n_results: int = 5) -> List[Dict[str, Any]]:
        """Query the vector store for similar documents"""
        results = self.collection.query(
            query_texts=[query_text],
            n_results=n_results
        )
        
        return [
            {
                "content": results["documents"][0][i] if i < len(results["documents"][0]) else "",
                "source": results["metadatas"][0][i].get("source", "") if i < len(results["metadatas"][0]) else "",
                "score": results["distances"][0][i] if i < len(results["distances"][0]) else 0
            }
            for i in range(n_results)
        ]