# ZCARE - Claude Code Agent Instructions

## Project Overview
ZCARE is a full-stack AI wellness companion app.
- Frontend: React + Vite (`client/`)
- Backend: Node.js + Express + MongoDB (`server/`)
- AI: Anthropic Claude API, wired in `server/utils/ai.js`
- Auth: JWT stored in localStorage

## Repo Layout
```text
ZCARE/
+-- client/
|   +-- src/
|   |   +-- App.jsx
|   |   +-- context/AuthContext.jsx
|   |   +-- utils/api.js
|   |   +-- utils/wellness.js
|   |   +-- utils/tokens.js
|   |   +-- layouts/AppShell.jsx
|   |   +-- components/
|   |   +-- pages/
|   +-- vite.config.js
+-- server/
    +-- server.js
    +-- middleware/auth.js
    +-- models/
    +-- routes/
    +-- utils/ai.js
```

## Environment Files
- `server/.env` - copy from `.env.example`, fill in:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `ANTHROPIC_API_KEY`
- Client has no `.env`; Vite proxies `/api` to `http://localhost:5000`.

## Dev Commands
```bash
# Terminal 1 - backend
cd server && npm install && node server.js

# Terminal 2 - frontend
cd client && npm install && npm run dev
```

## Phase 1 Fixes Already Applied
1. `server/routes/auth.js` accepts both `/signup` and `/register`.
2. `server/middleware/auth.js` reads `decoded.id`, matching the token payload.
3. `client/src/context/AuthContext.jsx` restores session once on mount and skips `/auth/me` for demo tokens.
4. `client/src/utils/api.js` dispatches `zcare:session-expired` instead of hard reloading on 401, and leaves demo sessions alone.
5. `server/routes/auth.js` has `GET /me` protected route returning `req.user`.

## Code Style Rules
- React: functional components only, hooks, no class components.
- Server: CommonJS (`require/module.exports`), async/await, try/catch.
- No TypeScript - plain JS throughout.
- Colors: use `C` from `client/src/utils/tokens.js` for inline styles.
- API calls: use `api` from `client/src/utils/api.js`, not raw fetch.
- Server routes: require `protect` middleware except auth routes.
- Error responses: `{ error: "message" }`.
- Success responses: `{ success: true, data }` or specific fields.

## Testing
No test framework is configured. Manually test with:
```bash
node server/test.js
```
or use curl/Postman against `http://localhost:5000/api/`.
