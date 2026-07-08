import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export async function fixBug() {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showErrorMessage('No active editor found');
        return;
    }
    
    const selection = editor.selection;
    const code = editor.document.getText(selection);
    
    if (!code) {
        vscode.window.showErrorMessage('Please select code to fix');
        return;
    }
    
    const language = editor.document.languageId;
    
    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'Fixing bugs...',
        cancellable: false
    }, async () => {
        try {
            const response = await backendClient.chat([
                { 
                    role: 'user', 
                    content: `Find and fix bugs in the following ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nProvide the fixed code with explanations.` 
                }
            ]);
            
            // Show response in a new document
            const doc = await vscode.workspace.openTextDocument({
                content: response.message?.content || 'No fix available',
                language: 'markdown'
            });
            await vscode.window.showTextDocument(doc);
        } catch (error) {
            vscode.window.showErrorMessage(`Error: ${error}`);
        }
    });
}