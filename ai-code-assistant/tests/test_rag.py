import pytest
from app.rag.splitter import CodeSplitter
from app.rag.retriever import CodeRetriever

def test_code_splitter():
    splitter = CodeSplitter(chunk_size=100, chunk_overlap=10)
    assert splitter.chunk_size == 100
    assert splitter.chunk_overlap == 10

def test_code_retriever():
    retriever = CodeRetriever()
    assert retriever.vector_store is not None