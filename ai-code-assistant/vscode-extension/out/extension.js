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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const askAI_1 = require("./commands/askAI");
const explainCode_1 = require("./commands/explainCode");
const generateCode_1 = require("./commands/generateCode");
const fixBug_1 = require("./commands/fixBug");
const refactorCode_1 = require("./commands/refactorCode");
const reviewCode_1 = require("./commands/reviewCode");
const sidebarView_1 = require("./views/sidebarView");
function activate(context) {
    console.log('AI Code Assistant is now active!');
    // Register commands
    context.subscriptions.push(vscode.commands.registerCommand('ai-code-assistant.askAI', askAI_1.askAI), vscode.commands.registerCommand('ai-code-assistant.explainCode', explainCode_1.explainCode), vscode.commands.registerCommand('ai-code-assistant.generateCode', generateCode_1.generateCode), vscode.commands.registerCommand('ai-code-assistant.fixBug', fixBug_1.fixBug), vscode.commands.registerCommand('ai-code-assistant.refactorCode', refactorCode_1.refactorCode), vscode.commands.registerCommand('ai-code-assistant.reviewCode', reviewCode_1.reviewCode));
    // Register sidebar view
    const sidebarView = new sidebarView_1.SidebarView(context);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider('ai-code-assistant-sidebar', sidebarView));
}
function deactivate() { }
//# sourceMappingURL=extension.js.map