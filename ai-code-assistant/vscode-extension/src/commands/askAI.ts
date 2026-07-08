import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export async function askAI() {
    const editor = vscode.window.activeTextEditor;
    
    // Get input from user
    const question = await vscode.window.showInputBox({
        prompt: 'Ask AI a question',
        placeHolder: 'How can I help you with your code?'
    });
    
    if (!question) {
        return;
    }
    
    // Show progress
    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'Asking AI...',
        cancellable: false
    }, async (progress) => {
        try {
            const response = await backendClient.chat([
                { role: 'user', content: question }
            ]);
            
            // Show response in a new document
            const doc = await vscode.workspace.openTextDocument({
                content: response.message?.content || response.answer || 'No response from AI',
                language: 'markdown'
            });
            await vscode.window.showTextDocument(doc);
        } catch (error) {
            vscode.window.showErrorMessage(`Error: ${error}`);
        }
    });
}