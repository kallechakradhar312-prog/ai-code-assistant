import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export class SidebarView implements vscode.WebviewViewProvider {
    public static readonly viewType = 'ai-code-assistant-sidebar';
    private _view?: vscode.WebviewView;

    constructor(private readonly _context: vscode.ExtensionContext) {}

    resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken
    ) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._context.extensionUri]
        };

        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

        // Handle messages from the webview
        webviewView.webview.onDidReceiveMessage(async (data) => {
            switch (data.type) {
                case 'ask':
                    await this._askAI(data.value);
                    break;
            }
        });
    }

    private async _askAI(question: string) {
        if (this._view) {
            this._view.webview.postMessage({ type: 'loading', value: true });
            
            try {
                const response = await backendClient.chat([
                    { role: 'user', content: question }
                ]);
                
                this._view.webview.postMessage({
                    type: 'response',
                    value: response.message?.content || 'No response'
                });
            } catch (error) {
                this._view.webview.postMessage({
                    type: 'error',
                    value: String(error)
                });
            }
        }
    }

    private _getHtmlForWebview(webview: vscode.Webview) {
        return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            font-family: var(--vscode-font-family);
            padding: 10px;
        }
        #chat-container {
            height: 400px;
            overflow-y: auto;
            border: 1px solid var(--vscode-editor-widget-border);
            margin-bottom: 10px;
            padding: 10px;
        }
        .message {
            margin-bottom: 10px;
        }
        .user { color: var(--vscode-textLink-foreground); }
        .ai { color: var(--vscode-textPreformat-foreground); }
        #input-box {
            width: 100%;
            box-sizing: border-box;
        }
    </style>
</head>
<body>
    <div id="chat-container"></div>
    <input id="input-box" type="text" placeholder="Ask AI..." />
    <script>
        const vscode = acquireVsCodeApi();
        const input = document.getElementById('input-box');
        const chatContainer = document.getElementById('chat-container');

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const value = input.value;
                if (value) {
                    vscode.postMessage({ type: 'ask', value });
                    input.value = '';
                }
            }
        });

        window.addEventListener('message', (e) => {
            const message = e.data;
            switch (message.type) {
                case 'response':
                    const aiMsg = document.createElement('div');
                    aiMsg.className = 'message ai';
                    aiMsg.textContent = 'AI: ' + message.value;
                    chatContainer.appendChild(aiMsg);
                    break;
            }
        });
    </script>
</body>
</html>`;
    }
}