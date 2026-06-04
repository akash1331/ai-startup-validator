# AI Startup Idea Validator

Full-stack application that validates startup ideas using Azure OpenAI. Enter an idea and get an AI-powered score, competitor analysis, investor pitch, and market size estimate.

## Architecture

```
frontend/   → Next.js 16 (React 19, Tailwind CSS 4)
backend/    → FastAPI (Python, httpx, Azure OpenAI)
```

## Quick Start

### 1. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create `backend/.env`:
- *The endpoint has been committed into repo intentionally for future references. However, the resource/key doesn't exist as it's deleted.*
```
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_DEPLOYMENT=your-deployment-name
```

```bash
uvicorn app.main:app --reload
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- Startup idea scoring (1–10) with detailed analysis
- Investor pitch generation
- TAM/SAM/SOM market size estimation with LaTeX math rendering
- PDF report export
- Dark mode support
