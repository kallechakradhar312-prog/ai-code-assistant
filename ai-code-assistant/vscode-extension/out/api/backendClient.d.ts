export declare class BackendClient {
    private baseUrl;
    constructor();
    chat(messages: Array<{
        role: string;
        content: string;
    }>, model?: string): Promise<any>;
    complete(prompt: string, language?: string, model?: string): Promise<any>;
    review(code: string, language: string, model?: string): Promise<any>;
}
