import * as vscode from 'vscode';
export declare class InlineSuggestionProvider implements vscode.InlineCompletionItemProvider {
    provideInlineCompletionItems(document: vscode.TextDocument, position: vscode.Position, _context: vscode.InlineCompletionContext, _token: vscode.CancellationToken): Promise<vscode.InlineCompletionItem[]>;
}
