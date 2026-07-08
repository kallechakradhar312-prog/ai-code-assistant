import os
from typing import List
from langchain.document_loaders import TextLoader, PythonLoader
from langchain.schema import Document

class CodeLoader:
    def __init__(self, project_path: str):
        self.project_path = project_path
    
    def load_codebase(self) -> List[Document]:
        """Load all code files from a project"""
        documents = []
        
        for root, dirs, files in os.walk(self.project_path):
            # Skip hidden directories and common non-code directories
            dirs[:] = [d for d in dirs if not d.startswith('.') and d not in ['node_modules', '__pycache__', 'venv', '.git']]
            
            for file in files:
                file_path = os.path.join(root, file)
                try:
                    if file.endswith('.py'):
                        loader = PythonLoader(file_path)
                    elif file.endswith(('.js', '.ts', '.jsx', '.tsx', '.java', '.cpp', '.c', '.go', '.rs')):
                        loader = TextLoader(file_path)
                    else:
                        continue
                    
                    docs = loader.load()
                    for doc in docs:
                        doc.metadata['source'] = file_path
                        doc.metadata['language'] = file.split('.')[-1]
                    documents.extend(docs)
                except Exception as e:
                    print(f"Error loading {file_path}: {e}")
        
        return documents