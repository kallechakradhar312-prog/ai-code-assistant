#!/usr/bin/env python3
"""
Script to create embeddings for documentation and knowledge base.
"""

from app.rag.embeddings import CodeEmbeddings

def create_knowledge_embeddings():
    """Create embeddings for knowledge base files"""
    embeddings = CodeEmbeddings()
    collection = embeddings.get_or_create_collection("knowledge")
    
    # This would be extended to load documentation files
    print("Knowledge embeddings collection created")
    return collection

if __name__ == "__main__":
    create_knowledge_embeddings()