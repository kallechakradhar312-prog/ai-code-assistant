import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export class AICodeActionProvider implements vscode.CodeActionProvider {
    async provideCodeActions(
        document: vscode.TextDocument,
        range: vscode.Range,
        _context: vscode.CodeActionContext,
        _token: vscode.CancellationToken
    ): Promise<vscode.CodeAction[]> {
        const code = document.getText(range);
        const language = document.languageId;
        
        const actions: vscode.CodeAction[] = [];
        
        // Add "Explain Code" action
        const explainAction = new vscode.CodeAction(
            'AI: Explain Code',
            vscode.CodeActionKind.QuickFix
        );
        explainAction.edit = new vscode.WorkspaceEdit();
        explainAction.command = {
            command: 'ai-code-assistant.explainCode',
            title: 'Explain Code',
            arguments: [code, language]
        };
        actions.push(explainAction);
        
        // Add "Fix Bug" action
        const fixAction = new vscode.CodeAction(
            'AI: Fix Bug',
            vscode.CodeActionKind.QuickFix
        );
        fixAction.edit = new vscode.WorkspaceEdit();
        fixAction.command = {
            command: 'ai-code-assistant.fixBug',
            title: 'Fix Bug',
            arguments: [code, language]
        };
        actions.push(fixAction);
        
        // Add "Refactor" action
        const refactorAction = new vscode.CodeAction(
            'AI: Refactor Code',
            vscode.CodeActionKind.QuickFix
        );
        refactorAction.edit = new vscode.WorkspaceEdit();
        refactorAction.command = {
            command: 'ai-code-assistant.refactorCode',
            title: 'Refactor Code',
            arguments: [code, language]
        };
        actions.push(refactorAction);
        
        return actions;
    }
}