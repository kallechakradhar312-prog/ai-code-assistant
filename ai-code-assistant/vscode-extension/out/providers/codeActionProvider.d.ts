import * as vscode from 'vscode';
export declare class AICodeActionProvider implements vscode.CodeActionProvider {
    provideCodeActions(document: vscode.TextDocument, range: vscode.Range, _context: vscode.CodeActionContext, _token: vscode.CancellationToken): Promise<vscode.CodeAction[]>;
}
