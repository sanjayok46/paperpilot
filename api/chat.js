// Vercel serverless proxy for Groq. The key lives ONLY in the GROQ_API_KEY env var.
const ALLOWED = ["messages","temperature","max_tokens","tools","tool_choice","response_format","top_p"];

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: { message: "Method not allowed" } });
  }
  const key = process.env.GROQ_API_KEY;
  if (!key) return res.status(500).json({ error: { message: "GROQ_API_KEY is not set. Add it in Vercel → Project → Settings → Environment Variables, then redeploy." } });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body || !Array.isArray(body.messages)) return res.status(400).json({ error: { message: "Body must include a messages array." } });

  const payload = { model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile" };
  for (const k of ALLOWED) if (body[k] !== undefined) payload[k] = body[k];
  if (payload.max_tokens > 4000) payload.max_tokens = 4000;

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify(payload),
    });
    const data = await r.json().catch(() => ({}));
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(502).json({ error: { message: "Could not reach Groq: " + e.message } });
  }
};
