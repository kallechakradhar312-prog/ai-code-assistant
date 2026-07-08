# API Documentation

## Base URL
`http://localhost:8000`

## Endpoints

### Chat API

**POST /api/chat/**

Chat completion endpoint for general AI interactions.

```json
{
  "messages": [
    {"role": "user", "content": "Your question here"}
  ],
  "model": "qwen2.5-coder",
  "temperature": 0.7,
  "max_tokens": 2048
}
```

**Response:**
```json
{
  "message": {
    "role": "assistant",
    "content": "AI response"
  },
  "usage": {
    "prompt_tokens": 10,
    "completion_tokens": 50
  }
}
```

### Completion API

**POST /api/completion/**

Code completion endpoint.

```json
{
  "prompt": "Create a function to sort an array",
  "language": "python",
  "model": "qwen2.5-coder"
}
```

**Response:**
```json
{
  "text": "Generated code",
  "usage": {...}
}
```

### Code Review API

**POST /api/review/**

Code review endpoint.

```json
{
  "code": "def foo():\n    pass",
  "language": "python"
}
```

**Response:**
```json
{
  "comments": [...],
  "summary": "Review summary"
}
```

### RAG API

**POST /api/rag/query**

Query the RAG system for code context.

```json
{
  "query": "How does authentication work?",
  "project_path": "/path/to/project",
  "top_k": 5
}
```

**Response:**
```json
{
  "results": [...],
  "answer": "Answer from RAG"
}
```

## Health Check

**GET /health**

Returns the health status of the API.

**Response:**
```json
{
  "status": "healthy"
}