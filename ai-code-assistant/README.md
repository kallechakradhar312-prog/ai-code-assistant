# AI Code Assistant

A general-purpose AI Coding Assistant (private GitHub Copilot alternative) with advanced features for code generation, explanation, debugging, refactoring, and more.

## Features

- **VS Code AI Assistant** - Integrated development environment support
- **Code Generation** - Generate code from natural language prompts
- **Code Explanation** - Understand complex code with AI assistance
- **Debugging** - Identify and fix bugs in your code
- **Refactoring** - Improve code quality and maintainability
- **Code Review** - Get AI-powered code review suggestions
- **Chat with Codebase** - Interactive conversation about your project
- **Repository Understanding** - Deep analysis of code repositories
- **Documentation Generation** - Auto-generate documentation for your code
- **MCP Tool Integration** - GitHub, Google Search, Kaggle, Google Scholar, File System

## Architecture

```
VS Code Extension ↔ FastAPI Backend ↔ LLM (Qwen/Llama)
                           ↓
                           RAG (ChromaDB)
                           ↓
                           MCP Tools
```

## Project Structure

```
ai-code-assistant/
├── vscode-extension/     # VS Code Extension (TypeScript)
├── backend/              # AI Backend (Python/FastAPI)
├── mcp/                # Model Context Protocol tools
├── knowledge/            # RAG Knowledge Base
├── vector_database/      # ChromaDB storage
├── database/             # SQL database
├── scripts/              # Utility scripts
├── tests/                # Test suite
├── docs/                 # Documentation
└── deployment/           # Docker & Kubernetes configs
```

## Quick Start

### Prerequisites
- Python 3.12+
- Node.js 18+
- Docker (optional)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ai-code-assistant.git
cd ai-code-assistant
```

2. Set up the backend:
```bash
cd backend
pip install -r requirements.txt
```

3. Set up the VS Code extension:
```bash
cd ../vscode-extension
npm install
npm run compile
```

4. Start the backend:
```bash
cd ../backend
uvicorn main:app --reload
```

5. Press F5 in VS Code to launch the extension.

## Build Phases

- **Phase 1**: VS Code Extension + FastAPI + Qwen API (Basic ChatGPT in VS Code)
- **Phase 2**: Code reading, explanation, generation
- **Phase 3**: RAG + Codebase indexing
- **Phase 4**: MCP tools
- **Phase 5**: Inline autocomplete (Copilot-like)

## License

MIT License - see [LICENSE](LICENSE) for details.