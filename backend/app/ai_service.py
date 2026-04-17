import os
import httpx
import json
import re
from dotenv import load_dotenv

load_dotenv()

AZURE_ENDPOINT = os.getenv("AZURE_OPENAI_ENDPOINT")
API_KEY = os.getenv("AZURE_OPENAI_API_KEY")
DEPLOYMENT = os.getenv("AZURE_OPENAI_DEPLOYMENT")

if not AZURE_ENDPOINT or not API_KEY or not DEPLOYMENT:
    raise RuntimeError(
        "Missing required env vars: AZURE_OPENAI_ENDPOINT, AZURE_OPENAI_API_KEY, AZURE_OPENAI_DEPLOYMENT"
    )

URL = f"{AZURE_ENDPOINT}/api/projects/idea-validator/openai/v1/responses"


async def call_ai(prompt: str) -> str:

    headers = {
        "Content-Type": "application/json",
        "api-key": API_KEY,
    }

    payload = {
        "model": DEPLOYMENT,
        "input": prompt,
    }

    async with httpx.AsyncClient(timeout=60) as client:
        response = await client.post(URL, headers=headers, json=payload)

    response.raise_for_status()

    data = response.json()

    return data["output"][0]["content"][0]["text"]


def extract_json(text: str):
    """Extract JSON from text if model wraps it in markdown"""
    match = re.search(r"\{[\s\S]*\}", text)
    if match:
        return match.group(0)
    return None


# --------------------------------
# STARTUP IDEA VALIDATION
# (your existing functionality)
# --------------------------------

async def analyze_startup_idea(idea: str):

    prompt = f"""
You are a startup advisor.

Analyze the startup idea below.

Return ONLY JSON in this format:

{{
"score": number,
"market_potential": "...",
"target_customers": "...",
"competitors": "...",
"revenue_model": "...",
"risks": "...",
"go_to_market": "..."
}}

Startup idea:
{idea}
"""

    text = await call_ai(prompt)

    cleaned = extract_json(text)

    if cleaned:
        try:
            return json.loads(cleaned)
        except (json.JSONDecodeError, ValueError):
            pass

    return {
        "score": 5,
        "market_potential": text,
        "target_customers": "Unknown",
        "competitors": "Unknown",
        "revenue_model": "Unknown",
        "risks": "Unknown",
        "go_to_market": "Unknown"
    }


# --------------------------------
# AI PITCH GENERATOR
# --------------------------------

async def generate_pitch(idea: str):

    prompt = f"""
Create a startup pitch.

Include sections:

Problem
Solution
Product
Target Market
Business Model
Why Now

Startup idea:
{idea}
"""

    text = await call_ai(prompt)

    return text


# --------------------------------
# MARKET SIZE ESTIMATOR
# --------------------------------

async def estimate_market(idea: str):

    prompt = f"""
Estimate the market size for this startup idea.

Include:
- TAM (Total Addressable Market)
- SAM (Serviceable Addressable Market)  
- SOM (Serviceable Obtainable Market)
- Brief explanation of the calculations

Provide the response in a clear, readable format.

Startup idea:
{idea}
"""

    text = await call_ai(prompt)

    return text