#!/bin/bash

# AI Code Assistant Start Script

echo "Starting AI Code Assistant..."

# Start backend
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &

echo "Backend started on http://localhost:8000"
echo "Press Ctrl+C to stop"