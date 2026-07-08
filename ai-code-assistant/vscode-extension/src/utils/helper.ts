/**
 * Helper utilities for the VS Code extension
 */

export function getLanguageFromFileName(fileName: string): string {
    const extension = fileName.split('.').pop()?.toLowerCase() || '';
    const languageMap: { [key: string]: string } = {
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

export function formatCodeBlock(code: string, language: string): string {
    return `\`\`\`${language}\n${code}\n\`\`\``;
}

export function extractCodeFromResponse(response: string): { code: string; language: string } | null {
    const match = response.match(/```(\w+)?\n([\s\S]*?)```/);
    if (match) {
        return {
            code: match[2],
            language: match[1] || 'text'
        };
    }
    return null;
}