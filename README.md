# AI-Native News Backend

Node.js + Express backend using ES6 modules for an AI-native news platform.

## Features

- ES module-based Express server
- CORS configured for React frontend
- Route and service layer separation (`src/routes`, `src/services`)
- Basic validation + try/catch error handling
- Real AI orchestration + chat via Gemini API
- Personalized feed route with profile-specific tags

## Endpoints

Base mount: `/api`

- `POST /api/process-article` (alias: `POST /api/news/process`)
- `GET /api/feed?profile=student|investor` (alias: `GET /api/news/feed?profile=...`)
- `POST /api/chat` (alias: `POST /api/news/chat`)

## Setup

```bash
npm install
npm run dev
```

## Example Requests

### 1) Process Article

```bash
curl -X POST http://localhost:5000/api/process-article \
  -H "Content-Type: application/json" \
  -d '{"articleText":"Markets rally as earnings beat estimates.","profileType":"investor"}'
```

### 2) Personalized Feed

```bash
curl "http://localhost:5000/api/feed?profile=student"
```

### 3) Chat Briefing

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"articleId":"art-101","userMessage":"Should I buy now?"}'
```

## Environment Variables

- `PORT` (default: `5000`)
- `FRONTEND_ORIGIN` (default: `http://localhost:3000`)
- `GEMINI_API_KEY` (required)
- `GEMINI_MODEL` (optional, default: `gemini-2.5-flash`)

### Example `.env`

```env
PORT=5000
FRONTEND_ORIGIN=http://localhost:3000
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```
