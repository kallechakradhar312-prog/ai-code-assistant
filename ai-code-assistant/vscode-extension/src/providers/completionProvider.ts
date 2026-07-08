import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export class AICompletionProvider implements vscode.CompletionItemProvider {
    async provideCompletionItems(
        document: vscode.TextDocument,
        position: vscode.Position,
        _token: vscode.CancellationToken,
        _context: vscode.CompletionContext
    ): Promise<vscode.CompletionItem[]> {
        const linePrefix = document.lineAt(position).text.substr(0, position.character);
        
        // Only trigger on specific patterns
        if (!linePrefix.endsWith('# AI:')) {
            return [];
        }
        
        const code = document.getText();
        const language = document.languageId;
        
        try {
            const response = await backendClient.complete(
                `Complete the following ${language} code:\n\n${code}`,
                language
            );
            
            const items: vscode.CompletionItem[] = [];
            const completion = response.text || '';
            
            const item = new vscode.CompletionItem('# AI completion');
            item.insertText = new vscode.SnippetString(completion);
            item.documentation = 'AI-generated completion';
            item.kind = vscode.CompletionItemKind.Snippet;
            items.push(item);
            
            return items;
        } catch (error) {
            return [];
        }
    }
}