REVIEW_PROMPTS = {
    "code_review": """You are a senior code reviewer. Review the following {language} code for quality and best practices.
    
    Code:
    ```{language}
    {code}
    ```
    
    Review for:
    1. Code quality and readability
    2. Performance considerations
    3. Security vulnerabilities
    4. Best practices adherence
    5. Maintainability
    
    Provide:
    - Line-by-line comments
    - Overall assessment
    - Specific improvement suggestions
    """
}