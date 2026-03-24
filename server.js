import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/api/roast', async (req, res) => {
  const { url, notes } = req.body || {};
  if (!url) return res.status(400).json({ error: 'Missing url' });

  const model = process.env.OPENROUTER_MODEL;
  const apiKey = process.env.OPENROUTER_API_KEY;
  const baseUrl = process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';
  if (!model || !apiKey) return res.status(500).json({ error: 'OpenRouter env missing' });

  const prompt = `You are UX Roast Relay: a sharp, funny but useful UX critic. Roast the product landing page at ${url}.

Optional founder notes: ${notes || 'none'}

Return markdown with these sections exactly:
# First Impression
# Brutal Truths
# Conversion Fixes
# Weirdly Good Ideas
# 24-Hour Action Plan

Be specific, concrete, and witty. Avoid generic advice.`;

  const r = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://ux-roast-relay.local',
      'X-Title': 'UX Roast Relay'
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: 'You create punchy, high-signal UX teardown reports in markdown.' },
        { role: 'user', content: prompt }
      ]
    })
  });

  const data = await r.json();
  if (!r.ok) return res.status(500).json({ error: data?.error?.message || 'LLM request failed', raw: data });
  const content = data?.choices?.[0]?.message?.content || 'No response';
  res.json({ markdown: content, model });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`listening on ${port}`));
