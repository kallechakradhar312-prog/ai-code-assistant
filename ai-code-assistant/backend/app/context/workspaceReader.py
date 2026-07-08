import os
from typing import List, Dict, Any

class WorkspaceReader:
    def __init__(self, workspace_path: str):
        self.workspace_path = workspace_path
    
    def read_file(self, file_path: str) -> str:
        """Read a file from the workspace"""
        full_path = os.path.join(self.workspace_path, file_path)
        try:
            with open(full_path, 'r', encoding='utf-8') as f:
                return f.read()
        except Exception as e:
            return f"Error reading file: {str(e)}"
    
    def list_files(self, directory: str = "") -> List[str]:
        """List all files in a directory"""
        full_path = os.path.join(self.workspace_path, directory)
        try:
            return os.listdir(full_path)
        except Exception as e:
            return []
    
    def get_file_info(self, file_path: str) -> Dict[str, Any]:
        """Get file information"""
        full_path = os.path.join(self.workspace_path, file_path)
        try:
            stat = os.stat(full_path)
            return {
                "path": file_path,
                "size": stat.st_size,
                "modified": stat.st_mtime
            }
        except Exception as e:
            return {"error": str(e)}