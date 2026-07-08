import os
from typing import Any

class FilesystemTool:
    def __init__(self):
        self.name = "filesystem"
        self.description = "File system operations: read, write, list files"
    
    def get_tool_definition(self) -> dict:
        return {
            "name": self.name,
            "description": self.description,
            "inputSchema": {
                "type": "object",
                "properties": {
                    "operation": {
                        "type": "string",
                        "enum": ["read_file", "write_file", "list_files", "search_files"],
                        "description": "File system operation to perform"
                    },
                    "path": {"type": "string", "description": "File path"},
                    "content": {"type": "string", "description": "Content to write"},
                    "pattern": {"type": "string", "description": "Search pattern"}
                },
                "required": ["operation"]
            }
        }
    
    async def execute(self, arguments: dict) -> list[Any]:
        operation = arguments.get("operation")
        
        if operation == "read_file":
            return await self._read_file(arguments)
        elif operation == "write_file":
            return await self._write_file(arguments)
        elif operation == "list_files":
            return await self._list_files(arguments)
        elif operation == "search_files":
            return await self._search_files(arguments)
        else:
            raise ValueError(f"Unknown operation: {operation}")
    
    async def _read_file(self, args: dict) -> list[Any]:
        path = args.get("path", "")
        try:
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            return [{"type": "text", "text": content}]
        except Exception as e:
            return [{"type": "text", "text": f"Error reading file: {str(e)}"}]
    
    async def _write_file(self, args: dict) -> list[Any]:
        return [{"type": "text", "text": "Filesystem write_file not yet implemented"}]
    
    async def _list_files(self, args: dict) -> list[Any]:
        path = args.get("path", ".")
        try:
            files = os.listdir(path)
            return [{"type": "text", "text": "\n".join(files)}]
        except Exception as e:
            return [{"type": "text", "text": f"Error listing files: {str(e)}"}]
    
    async def _search_files(self, args: dict) -> list[Any]:
        return [{"type": "text", "text": "Filesystem search_files not yet implemented"}]