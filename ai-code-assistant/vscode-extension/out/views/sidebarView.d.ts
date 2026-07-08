import * as vscode from 'vscode';
export declare class SidebarView implements vscode.WebviewViewProvider {
    private readonly _context;
    static readonly viewType = "ai-code-assistant-sidebar";
    private _view?;
    constructor(_context: vscode.ExtensionContext);
    resolveWebviewView(webviewView: vscode.WebviewView, context: vscode.WebviewViewResolveContext, _token: vscode.CancellationToken): void;
    private _askAI;
    private _getHtmlForWebview;
}
