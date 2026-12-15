# PaperPilot
1. Push this folder to GitHub (or run `vercel` in it).
2. Vercel → Project → Settings → Environment Variables → add `GROQ_API_KEY` (optional `GROQ_MODEL`).
3. Redeploy. The key stays server-side in `api/chat.js`; nothing is entered in the app.
Local test: `vercel dev` (with a `.env` copied from `.env.example`).

## Fallback
If `/api/chat` is missing, the key is unset or Groq rate-limits, the app automatically retries through a free keyless online model (text.pollinations.ai) so AI features keep working. Copilot still runs live searches in that mode.
