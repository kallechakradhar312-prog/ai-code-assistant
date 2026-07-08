# Setup Guide

## Prerequisites

- Python 3.12+
- Node.js 18+
- VS Code 1.88+
- Hugging Face API key

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-code-assistant.git
cd ai-code-assistant
```

### 2. Set Up Environment

```bash
# Copy environment file
cp .env.example .env

# Edit with your API keys
# HF_API_KEY=your_huggingface_key
# GITHUB_TOKEN=your_github_token
# GOOGLE_API_KEY=your_google_api_key
# KAGGLE_USERNAME=your_kaggle_username
# KAGGLE_KEY=your_kaggle_key
```

### 3. Install Backend

```bash
cd backend
pip install -r requirements.txt
```

### 4. Install VS Code Extension

```bash
cd ../vscode-extension
npm install
npm run compile
```

### 5. Start the Backend

```bash
cd ../backend
uvicorn main:app --reload
```

### 6. Launch the Extension

In VS Code, press F5 to launch the extension in a new window.

## Configuration

### Backend URL

The extension connects to the backend at `http://localhost:8000` by default.
To change this, update the `backendUrl` setting in VS Code settings.

### Model Selection

Set the `MODEL` environment variable to choose your preferred model:
- `qwen2.5-coder` (default)
- `qwen3-coder` (when available)
- `llama-3.1` or `llama-3.3`

## Development

### Running Tests

```bash
cd backend
pytest tests/
```

### Building Extension

```bash
cd vscode-extension
npm run compile
```

### Creating Extension Package

```bash
cd vscode-extension
vsce package