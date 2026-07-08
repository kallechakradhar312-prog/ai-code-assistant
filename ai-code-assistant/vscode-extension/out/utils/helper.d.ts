/**
 * Helper utilities for the VS Code extension
 */
export declare function getLanguageFromFileName(fileName: string): string;
export declare function formatCodeBlock(code: string, language: string): string;
export declare function extractCodeFromResponse(response: string): {
    code: string;
    language: string;
} | null;
