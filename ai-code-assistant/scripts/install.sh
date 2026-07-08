#!/bin/bash

# AI Code Assistant Installation Script

echo "Installing AI Code Assistant..."

# Install backend dependencies
cd backend
pip install -r requirements.txt

# Install VS Code extension dependencies
cd ../vscode-extension
npm install

# Create .env file from example
cd ..
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Created .env file. Please update with your API keys."
fi

echo "Installation complete!"
echo "Next steps:"
echo "1. Update .env with your API keys"
echo "2. Run 'cd backend && uvicorn main:app --reload' to start the backend"
echo "3. In VS Code, press F5 to launch the extension"