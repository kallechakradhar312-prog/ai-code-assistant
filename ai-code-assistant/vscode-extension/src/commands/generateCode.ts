import * as vscode from 'vscode';
import { BackendClient } from '../api/backendClient';

const backendClient = new BackendClient();

export async function generateCode() {
    const editor = vscode.window.activeTextEditor;
    
    // Get input from user
    const prompt = await vscode.window.showInputBox({
        prompt: 'Describe what code you want to generate',
        placeHolder: 'E.g., Create a function to sort an array in JavaScript'
    });
    
    if (!prompt) {
        return;
    }
    
    // Get language from active document or ask user
    let language = editor?.document.languageId || 'python';
    
    const langInput = await vscode.window.showInputBox({
        prompt: 'Enter programming language (press Enter to use current file language)',
        placeHolder: language
    });
    
    if (langInput) {
        language = langInput;
    }
    
    await vscode.window.withProgress({
        location: vscode.ProgressLocation.Notification,
        title: 'Generating code...',
        cancellable: false
    }, async () => {
        try {
            const response = await backendClient.complete(prompt, language);
            
            // Insert generated code at cursor position or show in new document
            if (editor) {
                const position = editor.selection.active;
                await editor.edit(editBuilder => {
                    editBuilder.insert(position, response.text || '');
                });
            } else {
                const doc = await vscode.workspace.openTextDocument({
                    content: response.text || 'No code generated',
                    language: language
                });
                await vscode.window.showTextDocument(doc);
            }
        } catch (error) {
            vscode.window.showErrorMessage(`Error: ${error}`);
        }
    });
}