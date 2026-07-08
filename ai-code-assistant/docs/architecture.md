# AI Code Assistant Architecture

## Overview

The AI Code Assistant is a private GitHub Copilot alternative designed to provide AI-powered coding assistance within VS Code.

## System Architecture

```
┌─────────────────┐
│   VS Code       │
│   Extension     │
└────────┬────────┘
         │
         │ HTTP/WebSocket
         │
┌────────▼────────┐
│   FastAPI       │
│   Backend       │
└────────┬────────┘
         │
         ├──────────────┐
         │              │
         ▼              ▼
┌─────────────────┐ ┌───────────────┐
│   LLM Layer     │ │   RAG Layer   │
│                 │ │               │
│ - Qwen2.5-Coder │ │ - ChromaDB    │
│ - Llama 3.x     │ │ - Embeddings  │
│ - HuggingFace   │ │ - Retriever   │
└────────┬────────┘ └────────┬──────┘
         │                   │
         └─────────┬─────────┘
                   │
                   ▼
         ┌─────────────────┐
         │   MCP Tools     │
         │                 │
         │ - GitHub        │
         │ - Google Search │
         │ - Kaggle        │
         │ - Scholar       │
         │ - Filesystem    │
         │ - Terminal      │
         └─────────────────┘
```

## Components

### VS Code Extension
- **extension.ts**: Main entry point, registers commands and views
- **commands/**: Individual command implementations
  - askAI.ts: General AI questions
  - explainCode.ts: Code explanation
  - generateCode.ts: Code generation
  - fixBug.ts: Bug fixing
  - refactorCode.ts: Code refactoring
  - reviewCode.ts: Code review
- **views/sidebarView.ts**: Sidebar webview for chat interface
- **api/backendClient.ts**: HTTP client for backend communication

### Backend (FastAPI)
- **main.py**: Application entry point
- **config/settings.py**: Configuration management
- **api/**: REST API endpoints
  - chat_api.py: Chat completion endpoint
  - completion_api.py: Code completion endpoint
  - code_review_api.py: Code review endpoint
  - rag_api.py: RAG query endpoint
- **llm/**: Language model integration
  - huggingface.py: Hugging Face API client
  - model_manager.py: Model orchestration
- **agents/**: AI agents for specific tasks
  - coding_agent.py: Code generation/explanation
  - debugging_agent.py: Bug detection/fixing
  - review_agent.py: Code review
  - documentation_agent.py: Documentation generation
- **rag/**: Retrieval-Augmented Generation
  - loader.py: Code loading
  - splitter.py: Text splitting
  - embeddings.py: Embedding management
  - vector_store.py: Vector storage
  - retriever.py: Context retrieval

### MCP (Model Context Protocol)
- **server.py**: MCP server implementation
- **tools/**: External tool integrations
  - github.py: GitHub operations
  - google_search.py: Web search
  - kaggle.py: Dataset search
  - scholar.py: Research paper search
  - filesystem.py: File operations
  - terminal.py: Command execution

## Data Flow

1. User triggers a command in VS Code
2. Extension sends request to FastAPI backend
3. Backend processes request using appropriate agent
4. Agent may use RAG to retrieve context
5. LLM generates response
6. Response is returned to extension
7. Extension displays result to user

## Build Phases

- **Phase 1**: Basic chat functionality (VS Code + FastAPI + Qwen API)
- **Phase 2**: Code reading, explanation, generation
- **Phase 3**: RAG + codebase indexing
- **Phase 4**: MCP tools integration
- **Phase 5**: Inline autocomplete (Copilot-like)