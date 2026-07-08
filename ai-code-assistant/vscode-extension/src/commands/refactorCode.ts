import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export async function refactorCode() {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showErrorMessage('No active editor found');
        return;
    }
    
    const selection = editor.selection;
    const code = editor.document.getText(selection);
    
    if (!code) {
        vscode.window.showErrorMessage('Please select code to refactor');
        return;
    }
    
    const language = editor.document.languageId;
    
    // Ask for refactoring style
    const style = await vscode.window.showQuickPick(
        ['clean', 'performance', 'readable', 'modern'],
        { placeHolder: 'Select refactoring style' }
    );
    
    if (!style) {
        return;
    }
    
    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'Refactoring code...',
        cancellable: false
    }, async () => {
        try {
            const response = await backendClient.chat([
                { 
                    role: 'user', 
                    content: `Refactor the following ${language} code for ${style} style:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nProvide the refactored code with explanations.` 
                }
            ]);
            
            // Show response in a new document
            const doc = await vscode.workspace.openTextDocument({
                content: response.message?.content || 'No refactoring available',
                language: 'markdown'
            });
            await vscode.window.showTextDocument(doc);
        } catch (error) {
            vscode.window.showErrorMessage(`Error: ${error}`);
        }
    });
}