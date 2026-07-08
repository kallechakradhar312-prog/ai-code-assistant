import pytest
from app.agents.coding_agent import CodingAgent
from app.agents.debugging_agent import DebuggingAgent
from app.agents.review_agent import ReviewAgent
from app.agents.documentation_agent import DocumentationAgent

def test_coding_agent_init():
    agent = CodingAgent()
    assert agent.name == "coding_agent"

def test_debugging_agent_init():
    agent = DebuggingAgent()
    assert agent.name == "debugging_agent"

def test_review_agent_init():
    agent = ReviewAgent()
    assert agent.name == "review_agent"

def test_documentation_agent_init():
    agent = DocumentationAgent()
    assert agent.name == "documentation_agent"