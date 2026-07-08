import * as vscode from 'vscode';

export class BackendClient {
    private baseUrl: string;

    constructor() {
        this.baseUrl = vscode.workspace.getConfiguration('ai-code-assistant').get('backendUrl') || 'http://localhost:8000';
    }

    async chat(messages: Array<{role: string, content: string}>, model?: string): Promise<any> {
        const response = await fetch(`${this.baseUrl}/api/chat/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ messages, model })
        });
        
        if (!response.ok) {
            throw new Error(`Backend error: ${response.statusText}`);
        }
        
        return response.json();
    }

    async complete(prompt: string, language?: string, model?: string): Promise<any> {
        const response = await fetch(`${this.baseUrl}/api/completion/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt, language, model })
        });
        
        if (!response.ok) {
            throw new Error(`Backend error: ${response.statusText}`);
        }
        
        return response.json();
    }

    async review(code: string, language: string, model?: string): Promise<any> {
        const response = await fetch(`${this.baseUrl}/api/review/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ code, language, model })
        });
        
        if (!response.ok) {
            throw new Error(`Backend error: ${response.statusText}`);
        }
        
        return response.json();
    }
}