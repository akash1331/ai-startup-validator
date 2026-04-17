# AI Startup Idea Validator — Backend

FastAPI backend that uses Azure OpenAI to analyze startup ideas, generate pitches, and estimate market size.

## Features

- **POST /analyze** — Score and evaluate a startup idea (market potential, competitors, risks, revenue model, go-to-market)
- **POST /pitch** — Generate a structured investor pitch
- **POST /market** — Estimate TAM/SAM/SOM market size
- **GET /** — Health check

## Tech Stack

- FastAPI with async routes
- httpx for async Azure OpenAI calls
- Pydantic v2 for request/response validation
- python-dotenv for configuration

## Getting Started

```bash
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
uvicorn app.main:app --reload
```

Server runs at [http://localhost:8000](http://localhost:8000). API docs at [http://localhost:8000/docs](http://localhost:8000/docs).

## Environment Variables

Create a `.env` file in the `backend/` directory:

```
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_DEPLOYMENT=your-deployment-name
```

All three are **required** — the app will fail on startup if any are missing.

## API Reference

### POST /analyze

Analyze a startup idea and return a scored evaluation.

**Request:**
```json
{ "idea": "AI tool that converts product descriptions into UI designs" }
```

**Response:**
```json
{
  "score": 7,
  "market_potential": "...",
  "target_customers": "...",
  "competitors": "...",
  "revenue_model": "...",
  "risks": "...",
  "go_to_market": "..."
}
```

### POST /pitch

Generate a startup pitch.

**Request:**
```json
{ "idea": "AI tool that converts product descriptions into UI designs" }
```

**Response:**
```json
{ "pitch": "..." }
```

### POST /market

Estimate market size (TAM/SAM/SOM).

**Request:**
```json
{ "idea": "AI tool that converts product descriptions into UI designs" }
```

**Response:**
```json
{ "market": "..." }
```
