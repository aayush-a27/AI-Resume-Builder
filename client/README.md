# Resumind

A production-minded AI resume builder with a React/Vite client and an Express/MongoDB API.

## What is included

- Responsive SaaS landing page, dashboard, and six-step resume editor
- Three recruiter-friendly resume templates with live preview
- Local auto-save, dark mode, profile image support, and PDF export
- AI summary generation through OpenAI, Gemini, or a local deterministic fallback
- JWT authentication, protected resume CRUD, validation, upload adapter, and centralized errors
- Feature-based frontend and backend architecture with UI, business logic, and persistence separated

## Run locally

Requirements: Node.js 20+ and MongoDB.

```bash
npm install
npm --prefix server install
copy .env.example .env
copy server\.env.example server\.env
npm run dev:all
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

The frontend works as a local-first demo without MongoDB or AI credentials. To run the API, update `server/.env`. Keep `AI_PROVIDER=mock` for local deterministic summaries, or set it to `openai` / `gemini` and add the corresponding API key.

## Architecture

Frontend features live in `src/features`; reusable presentation primitives live in `src/components`; cross-feature state and infrastructure are in `src/context`, `src/hooks`, `src/lib`, and `src/utils`.

Backend features live in `server/src/features`. Each domain owns its controller, service, repository, model, validation, and route modules. Controllers translate HTTP, services hold business rules, and repositories are the only database-facing layer.

## API

Base URL: `/api/v1`

| Method | Route | Access |
| --- | --- | --- |
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |
| GET | `/auth/me` | Private |
| GET/POST | `/resumes` | Private |
| GET/PATCH/DELETE | `/resumes/:id` | Private |
| POST | `/ai/summary` | Public demo endpoint |
| POST | `/uploads/image` | Private |
| GET | `/templates` | Public |

For a public deployment, add rate limiting to authentication and AI routes and keep provider secrets exclusively on the server.
