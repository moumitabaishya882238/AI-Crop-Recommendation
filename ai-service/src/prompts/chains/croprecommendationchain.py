from src.llms.groq.client import chatModel
from src.prompts.system_prompt import prompt

croprecommendationchain = prompt | chatModel