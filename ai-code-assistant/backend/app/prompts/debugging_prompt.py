DEBUGGING_PROMPTS = {
    "analyze": """You are a debugging expert. Analyze the following code for potential bugs and issues.
    
    {error_section}
    Code:
    ```{language}
    {code}
    ```
    
    Provide:
    1. Identified issues
    2. Root cause analysis
    3. Fix suggestions
    4. Prevention tips
    """,
    
    "fix": """You are a debugging expert. Fix the following code.
    
    {error_section}
    Code:
    ```{language}
    {code}
    ```
    
    Provide:
    1. The fixed code
    2. Explanation of what was wrong
    3. How the fix addresses the issue
    """
}