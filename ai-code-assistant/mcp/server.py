import asyncio
from mcp.server import Server
from mcp.server.stdio import stdio_server
from mcp.types import Tool
from mcp.tools.github import GitHubTool
from mcp.tools.google_search import GoogleSearchTool
from mcp.tools.kaggle import KaggleTool
from mcp.tools.scholar import ScholarTool
from mcp.tools.filesystem import FilesystemTool
from mcp.tools.terminal import TerminalTool

# Create MCP server
server = Server("ai-code-assistant")

# Register tools
github_tool = GitHubTool()
google_search_tool = GoogleSearchTool()
kaggle_tool = KaggleTool()
scholar_tool = ScholarTool()
filesystem_tool = FilesystemTool()
terminal_tool = TerminalTool()

@server.list_tools()
async def list_tools() -> list[Tool]:
    return [
        github_tool.get_tool_definition(),
        google_search_tool.get_tool_definition(),
        kaggle_tool.get_tool_definition(),
        scholar_tool.get_tool_definition(),
        filesystem_tool.get_tool_definition(),
        terminal_tool.get_tool_definition()
    ]

@server.call_tool()
async def call_tool(name: str, arguments: dict) -> list:
    if name == "github":
        return await github_tool.execute(arguments)
    elif name == "google_search":
        return await google_search_tool.execute(arguments)
    elif name == "kaggle":
        return await kaggle_tool.execute(arguments)
    elif name == "scholar":
        return await scholar_tool.execute(arguments)
    elif name == "filesystem":
        return await filesystem_tool.execute(arguments)
    elif name == "terminal":
        return await terminal_tool.execute(arguments)
    else:
        raise ValueError(f"Unknown tool: {name}")

async def main():
    async with stdio_server() as (read_stream, write_stream):
        await server.run(
            read_stream,
            write_stream,
            server.list_tools(),
            server.call_tool()
        )

if __name__ == "__main__":
    asyncio.run(main())