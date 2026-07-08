import * as vscode from 'vscode';
export declare class ChatPanel {
    static currentPanel: ChatPanel | undefined;
    static readonly viewType = "ai-code-assistant.chat";
    private readonly _panel;
    private readonly _extensionUri;
    private _disposables;
    static show(extensionUri: vscode.Uri): void;
    private constructor();
    private _handleMessage;
    private _askAI;
    private _update;
    private _getHtmlForWebview;
    dispose(): void;
}
