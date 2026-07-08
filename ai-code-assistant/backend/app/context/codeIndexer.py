import os
from typing import List, Dict, Any
from app.rag.loader import CodeLoader
from app.rag.splitter import CodeSplitter
from app.rag.vector_store import VectorStore

class CodeIndexer:
    def __init__(self, project_path: str, collection_name: str = "codebase"):
        self.project_path = project_path
        self.collection_name = collection_name
        self.loader = CodeLoader(project_path)
        self.splitter = CodeSplitter()
        self.vector_store = VectorStore(collection_name)
    
    def index(self) -> int:
        """Index all code in the project"""
        # Load code
        documents = self.loader.load_codebase()
        
        # Split into chunks
        chunks = self.splitter.split_documents(documents)
        
        # Add to vector store
        self.vector_store.add_documents(
            [{"content": doc.page_content, "metadata": doc.metadata} for doc in chunks]
        )
        
        return len(chunks)