from app.nlp.prompting import build_user_prompt

def test_build_user_prompt_preserves_input():
    result = build_user_prompt("question", "What is dependency injection?")
    assert "dependency injection" in result
