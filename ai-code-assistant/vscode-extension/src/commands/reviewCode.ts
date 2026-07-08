import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export async function reviewCode() {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showErrorMessage('No active editor found');
        return;
    }
    
    const selection = editor.selection;
    const code = editor.document.getText(selection);
    
    if (!code) {
        vscode.window.showErrorMessage('Please select code to review');
        return;
    }
    
    const language = editor.document.languageId;
    
    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'Reviewing code...',
        cancellable: false
    }, async () => {
        try {
            const response = await backendClient.review(code, language);
            
            // Show response in a new document
            const doc = await vscode.workspace.openTextDocument({
                content: response.summary || 'No review available',
                language: 'markdown'
            });
            await vscode.window.showTextDocument(doc);
        } catch (error) {
            vscode.window.showErrorMessage(`Error: ${error}`);
        }
    });
}