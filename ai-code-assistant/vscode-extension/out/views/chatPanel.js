"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatPanel = void 0;
const vscode = __importStar(require("vscode"));
const backendClient_1 = require("../api/backendClient");
const backendClient = new backendClient_1.BackendClient();
class ChatPanel {
    static currentPanel;
    static viewType = 'ai-code-assistant.chat';
    _panel;
    _extensionUri;
    _disposables = [];
    static show(extensionUri) {
        const column = vscode.window.activeTextEditor
            ? vscode.window.activeTextEditor.viewColumn
            : undefined;
        if (ChatPanel.currentPanel) {
            ChatPanel.currentPanel._panel.reveal(column);
            return;
        }
        const panel = vscode.window.createWebviewPanel(ChatPanel.viewType, 'AI Code Assistant Chat', column || vscode.ViewColumn.One, {
            enableScripts: true
        });
        ChatPanel.currentPanel = new ChatPanel(panel, extensionUri);
    }
    constructor(panel, extensionUri) {
        this._panel = panel;
        this._extensionUri = extensionUri;
        this._update();
        this._panel.onDidDispose(() => this.dispose());
        this._panel.webview.onDidReceiveMessage((message) => this._handleMessage(message));
    }
    async _handleMessage(message) {
        switch (message.type) {
            case 'ask':
                await this._askAI(message.value || '');
                break;
        }
    }
    async _askAI(question) {
        this._panel.webview.postMessage({ type: 'loading', value: true });
        try {
            const response = await backendClient.chat([
                { role: 'user', content: question }
            ]);
            this._panel.webview.postMessage({
                type: 'response',
                value: response.message?.content || 'No response'
            });
        }
        catch (error) {
            this._panel.webview.postMessage({
                type: 'error',
                value: String(error)
            });
        }
    }
    _update() {
        this._panel.webview.html = this._getHtmlForWebview();
    }
    _getHtmlForWebview() {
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
    dispose() {
        ChatPanel.currentPanel = undefined;
        this._panel.dispose();
        this._disposables.forEach(d => d.dispose());
    }
}
exports.ChatPanel = ChatPanel;
//# sourceMappingURL=chatPanel.js.map