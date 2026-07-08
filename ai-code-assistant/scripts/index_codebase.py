#!/usr/bin/env python3
"""
Script to index a codebase for RAG.
Usage: python scripts/index_codebase.py /path/to/project
"""

import sys
from app.rag.loader import CodeLoader
from app.rag.splitter import CodeSplitter
from app.rag.vector_store import VectorStore

def index_codebase(project_path: str, collection_name: str = "codebase"):
    """Index a codebase for RAG queries"""
    print(f"Indexing codebase at: {project_path}")
    
    # Load code
    loader = CodeLoader(project_path)
    documents = loader.load_codebase()
    print(f"Loaded {len(documents)} documents")
    
    # Split into chunks
    splitter = CodeSplitter()
    chunks = splitter.split_documents(documents)
    print(f"Split into {len(chunks)} chunks")
    
    # Add to vector store
    vector_store = VectorStore(collection_name)
    vector_store.add_documents(
        [{"content": doc.page_content, "metadata": doc.metadata} for doc in chunks]
    )
    print(f"Indexed {len(chunks)} chunks to vector store")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python scripts/index_codebase.py /path/to/project")
        sys.exit(1)
    
    project_path = sys.argv[1]
    index_codebase(project_path)