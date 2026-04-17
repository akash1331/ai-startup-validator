# AI Startup Idea Validator — Frontend

Next.js 16 app that lets users validate startup ideas, generate investor pitches, estimate market size, and export PDF reports — all powered by Azure OpenAI.

## Features

- **Idea Validation** — AI-scored analysis with market potential, competitors, risks, revenue model, and go-to-market strategy
- **Pitch Generator** — One-click startup pitch with Problem/Solution/Product/Market/Business Model sections
- **Market Size Estimator** — TAM/SAM/SOM breakdown with rendered LaTeX math equations
- **PDF Export** — Downloadable investor-ready report via html2pdf.js
- **Dark Mode** — System-aware theme toggle using next-themes

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4 with Typography plugin
- react-markdown + remark-math + rehype-katex for rich content rendering
- html2pdf.js for PDF generation

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://localhost:8000` |

Create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
