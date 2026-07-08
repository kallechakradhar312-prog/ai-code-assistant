import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export class ChatPanel {
    public static currentPanel: ChatPanel | undefined;
    public static readonly viewType = 'ai-code-assistant.chat';
    
    private readonly _panel: vscode.WebviewPanel;
    private readonly _extensionUri: vscode.Uri;
    private _disposables: vscode.Disposable[] = [];
    
    public static show(extensionUri: vscode.Uri) {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;
        
        if (ChatPanel.currentPanel) {
            ChatPanel.currentPanel._panel.reveal(column);
            return;
        }
        
        const panel = vscode.window.createWebviewPanel(
            ChatPanel.viewType,
            'AI Code Assistant Chat',
            column || vscode.ViewColumn.One,
            {
                enableScripts: true
            }
        );
        
        ChatPanel.currentPanel = new ChatPanel(panel, extensionUri);
    }
    
    private constructor(panel: vscode.WebviewPanel, extensionUri: vscode.Uri) {
        this._panel = panel;
        this._extensionUri = extensionUri;
        
        this._update();
        
        this._panel.onDidDispose(() => this.dispose());
        
        this._panel.webview.onDidReceiveMessage(
            (message) => this._handleMessage(message)
        );
    }
    
    private async _handleMessage(message: { type: string; value?: string }) {
        switch (message.type) {
            case 'ask':
                await this._askAI(message.value || '');
                break;
        }
    }
    
    private async _askAI(question: string) {
        this._panel.webview.postMessage({ type: 'loading', value: true });
        
        try {
            const response = await backendClient.chat([
                { role: 'user', content: question }
            ]);
            
            this._panel.webview.postMessage({
                type: 'response',
                value: response.message?.content || 'No response'
            });
        } catch (error) {
            this._panel.webview.postMessage({
                type: 'error',
                value: String(error)
            });
        }
    }
    
    private _update() {
        this._panel.webview.html = this._getHtmlForWebview();
    }
    
    private _getHtmlForWebview() {
        return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: var(--vscode-font-family); padding: 10px; }
        #chat { height: 400px; overflow-y: auto; border: 1px solid var(--vscode-editor-widget-border); margin-bottom: 10px; padding: 10px; }
        #input { width: 100%; box-sizing: border-box; }
    </style>
</head>
<body>
    <div id="chat"></div>
    <input id="input" type="text" placeholder="Ask AI..." />
    <script>
        const vscode = acquireVsCodeApi();
        const input = document.getElementById('input');
        const chat = document.getElementById('chat');
        
        input.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                const value = input.value;
                if (value) {
                    vscode.postMessage({ type: 'ask', value });
                    input.value = '';
                }
            }
        });
        
        window.addEventListener('message', e => {
            const msg = e.data;
            if (msg.type === 'response') {
                const div = document.createElement('div');
                div.textContent = 'AI: ' + msg.value;
                chat.appendChild(div);
            }
        });
    </script>
</body>
</html>`;
    }
    
    public dispose() {
        ChatPanel.currentPanel = undefined;
        this._panel.dispose();
        this._disposables.forEach(d => d.dispose());
    }
}