"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.refactorCode = refactorCode;
const vscode = __importStar(require("vscode"));
const backendClient_1 = require("../api/backendClient");
const backendClient = new backendClient_1.BackendClient();
async function refactorCode() {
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
    const style = await vscode.window.showQuickPick(['clean', 'performance', 'readable', 'modern'], { placeHolder: 'Select refactoring style' });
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
        }
        catch (error) {
            vscode.window.showErrorMessage(`Error: ${error}`);
        }
    });
}
//# sourceMappingURL=refactorCode.js.map