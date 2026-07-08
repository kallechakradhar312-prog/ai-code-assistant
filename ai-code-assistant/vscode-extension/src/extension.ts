import * as vscode from 'vscode';
import { askAI } from './commands/askAI';
import { explainCode } from './commands/explainCode';
import { generateCode } from './commands/generateCode';
import { fixBug } from './commands/fixBug';
import { refactorCode } from './commands/refactorCode';
import { reviewCode } from './commands/reviewCode';
import { SidebarView } from './views/sidebarView';

export function activate(context: vscode.ExtensionContext) {
    console.log('AI Code Assistant is now active!');

    // Register commands
    context.subscriptions.push(
        vscode.commands.registerCommand('ai-code-assistant.askAI', askAI),
        vscode.commands.registerCommand('ai-code-assistant.explainCode', explainCode),
        vscode.commands.registerCommand('ai-code-assistant.generateCode', generateCode),
        vscode.commands.registerCommand('ai-code-assistant.fixBug', fixBug),
        vscode.commands.registerCommand('ai-code-assistant.refactorCode', refactorCode),
        vscode.commands.registerCommand('ai-code-assistant.reviewCode', reviewCode)
    );

    // Register sidebar view
    const sidebarView = new SidebarView(context);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            'ai-code-assistant-sidebar',
            sidebarView
        )
    );
}

export function deactivate() {}