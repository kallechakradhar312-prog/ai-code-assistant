"use strict";
/**
 * Helper utilities for the VS Code extension
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLanguageFromFileName = getLanguageFromFileName;
exports.formatCodeBlock = formatCodeBlock;
exports.extractCodeFromResponse = extractCodeFromResponse;
function getLanguageFromFileName(fileName) {
    const extension = fileName.split('.').pop()?.toLowerCase() || '';
    const languageMap = {
        'py': 'python',
        'js': 'javascript',
        'ts': 'typescript',
        'jsx': 'javascript',
        'tsx': 'typescript',
        'java': 'java',
        'cpp': 'cpp',
        'c': 'c',
        'go': 'go',
        'rs': 'rust',
        'rb': 'ruby',
        'php': 'php',
        'swift': 'swift',
        'kt': 'kotlin',
        'scala': 'scala',
        'r': 'r',
        'sql': 'sql',
        'sh': 'bash',
        'ps1': 'powershell'
    };
    return languageMap[extension] || 'text';
}
function formatCodeBlock(code, language) {
    return `\`\`\`${language}\n${code}\n\`\`\``;
}
function extractCodeFromResponse(response) {
    const match = response.match(/```(\w+)?\n([\s\S]*?)```/);
    if (match) {
        return {
            code: match[2],
            language: match[1] || 'text'
        };
    }
    return null;
}
//# sourceMappingURL=helper.js.map