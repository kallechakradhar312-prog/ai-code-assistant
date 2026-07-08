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
exports.AICompletionProvider = void 0;
const vscode = __importStar(require("vscode"));
const backendClient_1 = require("../api/backendClient");
const backendClient = new backendClient_1.BackendClient();
class AICompletionProvider {
    async provideCompletionItems(document, position, _token, _context) {
        const linePrefix = document.lineAt(position).text.substr(0, position.character);
        // Only trigger on specific patterns
        if (!linePrefix.endsWith('# AI:')) {
            return [];
        }
        const code = document.getText();
        const language = document.languageId;
        try {
            const response = await backendClient.complete(`Complete the following ${language} code:\n\n${code}`, language);
            const items = [];
            const completion = response.text || '';
            const item = new vscode.CompletionItem('# AI completion');
            item.insertText = new vscode.SnippetString(completion);
            item.documentation = 'AI-generated completion';
            item.kind = vscode.CompletionItemKind.Snippet;
            items.push(item);
            return items;
        }
        catch (error) {
            return [];
        }
    }
}
exports.AICompletionProvider = AICompletionProvider;
//# sourceMappingURL=completionProvider.js.map