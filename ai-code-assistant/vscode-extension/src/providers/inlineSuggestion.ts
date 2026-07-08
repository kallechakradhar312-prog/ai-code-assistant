import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export class InlineSuggestionProvider implements vscode.InlineCompletionItemProvider {
    async provideInlineCompletionItems(
        document: vscode.TextDocument,
        position: vscode.Position,
        _context: vscode.InlineCompletionContext,
        _token: vscode.CancellationToken
    ): Promise<vscode.InlineCompletionItem[]> {
        const code = document.getText();
        const language = document.languageId;
        
        try {
            const response = await backendClient.complete(
                `Complete the following ${language} code:\n\n${code}`,
                language
            );
            
            const completion = response.text || '';
            
            return [
                {
                    insertText: completion,
                    range: new vscode.Range(position, position)
                }
            ];
        } catch (error) {
            return [];
        }
    }
}