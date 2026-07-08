# Development Guide

## Project Structure

```
ai-code-assistant/
├── vscode-extension/     # TypeScript extension
├── backend/              # Python FastAPI backend
├── mcp/                  # MCP tools
├── knowledge/            # RAG knowledge base
├── vector_database/      # ChromaDB storage
├── database/             # SQL database
├── scripts/              # Utility scripts
├── tests/                # Test suite
├── docs/                 # Documentation
└── deployment/           # Docker/Kubernetes configs
```

## Backend Development

### Adding New API Endpoints

1. Create a new file in `backend/app/api/`
2. Define request/response models with Pydantic
3. Implement the endpoint handler
4. Register the router in `main.py`

### Adding New Agents

1. Create a new file in `backend/app/agents/`
2. Extend the base agent pattern
3. Use `model_manager` for LLM calls
4. Add tests in `tests/`

### Adding New MCP Tools

1. Create a new file in `mcp/tools/`
2. Implement `get_tool_definition()` and `execute()` methods
3. Register in `mcp/server.py`

## Extension Development

### Adding New Commands

1. Create a new file in `vscode-extension/src/commands/`
2. Register in `extension.ts`
3. Add to `package.json` contributes section

### Adding New Views

1. Create a new file in `vscode-extension/src/views/`
2. Implement `WebviewViewProvider`
3. Register in `extension.ts`

## Testing

```bash
# Run all tests
pytest tests/

# Run specific test file
pytest tests/test_llm.py

# Run with coverage
pytest --cov=app tests/
```

## Code Style

- Python: Follow PEP 8, use black formatter
- TypeScript: Follow VS Code extension guidelines
- Use type hints in Python
- Use proper error handling

## Build Phases

### Phase 1 (Current)
- [x] Basic project structure
- [x] VS Code extension skeleton
- [x] FastAPI backend
- [x] Hugging Face API integration

### Phase 2
- [ ] Code reading functionality
- [ ] Code explanation
- [ ] Code generation

### Phase 3
- [ ] RAG implementation
- [ ] Codebase indexing
- [ ] Context-aware responses

### Phase 4
- [ ] MCP tools integration
- [ ] GitHub operations
- [ ] Web search

### Phase 5
- [ ] Inline autocomplete
- [ ] Copilot-like suggestions
- [ ] Real-time completion