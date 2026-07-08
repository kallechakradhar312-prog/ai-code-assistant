import subprocess
import asyncio
from typing import Any

class TerminalTool:
    def __init__(self):
        self.name = "terminal"
        self.description = "Terminal operations: run commands, analyze errors"
    
    def get_tool_definition(self) -> dict:
        return {
            "name": self.name,
            "description": self.description,
            "inputSchema": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "Command to execute"},
                    "shell": {"type": "string", "default": "sh"}
                },
                "required": ["command"]
            }
        }
    
    async def execute(self, arguments: dict) -> list[Any]:
        command = arguments.get("command", "")
        
        try:
            process = await asyncio.create_subprocess_shell(
                command,
                stdout=asyncio.subprocess.PIPE,
                stderr=asyncio.subprocess.PIPE
            )
            
            stdout, stderr = await process.communicate()
            
            return [{
                "type": "text",
                "text": f"Exit code: {process.returncode}\n\nOutput:\n{stdout.decode()}\n\nErrors:\n{stderr.decode()}"
            }]
        except Exception as e:
            return [{"type": "text", "text": f"Error executing command: {str(e)}"}]
    
    async def run(self, command: str) -> list[Any]:
        return await self.execute({"command": command})