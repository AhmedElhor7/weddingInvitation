import 'server-only';

const GROK_API_URL = 'https://api.x.ai/v1/chat/completions';
const DEFAULT_MODEL = 'grok-3-mini';

interface GrokResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

export async function askGrok(systemPrompt: string, userMessage: string): Promise<string> {
  const apiKey = process.env.GROK_API_KEY;
  if (!apiKey) throw new Error('GROK_API_KEY is not configured');

  const response = await fetch(GROK_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.GROK_MODEL?.trim() || DEFAULT_MODEL,
      temperature: 0.5,
      max_tokens: 250,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
    }),
    signal: AbortSignal.timeout(15_000),
    cache: 'no-store',
  });

  if (!response.ok) throw new Error('Grok API request failed');

  const payload = (await response.json()) as GrokResponse;
  const content = payload.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error('Grok API returned an empty response');
  return content.slice(0, 800);
}
