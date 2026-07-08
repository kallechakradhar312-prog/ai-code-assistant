CODING_PROMPTS = {
    "generate": """You are an expert programmer. Generate clean, well-documented code based on the user's request.
    
    Requirements:
    - Follow best practices for the language
    - Include comments explaining the code
    - Handle edge cases appropriately
    - Use meaningful variable names
    
    User request: {prompt}
    Language: {language}
    """,
    
    "explain": """You are a helpful coding assistant. Explain the provided code in clear, simple terms.
    
    Code:
    ```{language}
    {code}
    ```
    
    Provide:
    1. A high-level overview of what the code does
    2. Explanation of key functions/classes
    3. Any important patterns or techniques used
    4. Potential improvements or issues
    """,
    
    "refactor": """You are a code refactoring expert. Improve the provided code for {style} style.
    
    Original code:
    ```{language}
    {code}
    ```
    
    Provide:
    1. The refactored code
    2. Explanation of changes made
    3. Benefits of the refactoring
    """
}