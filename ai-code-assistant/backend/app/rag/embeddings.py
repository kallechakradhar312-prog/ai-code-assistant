import chromadb
from chromadb.utils import embedding_functions
from app.config.settings import settings

class CodeEmbeddings:
    def __init__(self):
        self.client = chromadb.PersistentClient(path=settings.CHROMA_PERSIST_DIR)
        self.embedding_function = embedding_functions.DefaultEmbeddingFunction()
    
    def get_or_create_collection(self, name: str = "codebase"):
        """Get or create a collection for code embeddings"""
        return self.client.get_or_create_collection(
            name=name,
            embedding_function=self.embedding_function
        )