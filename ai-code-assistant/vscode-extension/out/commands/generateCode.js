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
exports.generateCode = generateCode;
const vscode = __importStar(require("vscode"));
const backendClient_1 = require("../api/backendClient");
const backendClient = new backendClient_1.BackendClient();
async function generateCode() {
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
            }
            else {
                const doc = await vscode.workspace.openTextDocument({
                    content: response.text || 'No code generated',
                    language: language
                });
                await vscode.window.showTextDocument(doc);
            }
        }
        catch (error) {
            vscode.window.showErrorMessage(`Error: ${error}`);
        }
    });
}
//# sourceMappingURL=generateCode.js.map