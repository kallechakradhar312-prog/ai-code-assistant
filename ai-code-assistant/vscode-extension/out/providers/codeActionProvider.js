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
exports.AICodeActionProvider = void 0;
const vscode = __importStar(require("vscode"));
const backendClient_1 = require("../api/backendClient");
const backendClient = new backendClient_1.BackendClient();
class AICodeActionProvider {
    async provideCodeActions(document, range, _context, _token) {
        const code = document.getText(range);
        const language = document.languageId;
        const actions = [];
        // Add "Explain Code" action
        const explainAction = new vscode.CodeAction('AI: Explain Code', vscode.CodeActionKind.QuickFix);
        explainAction.edit = new vscode.WorkspaceEdit();
        explainAction.command = {
            command: 'ai-code-assistant.explainCode',
            title: 'Explain Code',
            arguments: [code, language]
        };
        actions.push(explainAction);
        // Add "Fix Bug" action
        const fixAction = new vscode.CodeAction('AI: Fix Bug', vscode.CodeActionKind.QuickFix);
        fixAction.edit = new vscode.WorkspaceEdit();
        fixAction.command = {
            command: 'ai-code-assistant.fixBug',
            title: 'Fix Bug',
            arguments: [code, language]
        };
        actions.push(fixAction);
        // Add "Refactor" action
        const refactorAction = new vscode.CodeAction('AI: Refactor Code', vscode.CodeActionKind.QuickFix);
        refactorAction.edit = new vscode.WorkspaceEdit();
        refactorAction.command = {
            command: 'ai-code-assistant.refactorCode',
            title: 'Refactor Code',
            arguments: [code, language]
        };
        actions.push(refactorAction);
        return actions;
    }
}
exports.AICodeActionProvider = AICodeActionProvider;
//# sourceMappingURL=codeActionProvider.js.map