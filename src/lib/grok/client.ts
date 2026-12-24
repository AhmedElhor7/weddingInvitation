import 'server-only';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROK_API_URL = 'https://api.x.ai/v1/chat/completions';
const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-20b';
const DEFAULT_GROK_MODEL = 'grok-3-mini';

interface ChatCompletionResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

type CompletionOptions = Record<string, string | number>;

async function requestCompletion(
  url: string,
  apiKey: string,
  model: string,
  systemPrompt: string,
  userMessage: string,
  options: CompletionOptions,
  providerLabel: string,
): Promise<string> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      ...options,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
    }),
    signal: AbortSignal.timeout(20_000),
    cache: 'no-store',
  });

  if (!response.ok) throw new Error(`${providerLabel} API request failed`);

  const payload = (await response.json()) as ChatCompletionResponse;
  const content = payload.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error(`${providerLabel} API returned an empty response`);
  return content.slice(0, 800);
}

export async function askGrok(systemPrompt: string, userMessage: string): Promise<string> {
  const groqApiKey = process.env.GROQ_API_KEY?.trim();
  if (groqApiKey) {
    return requestCompletion(
      GROQ_API_URL,
      groqApiKey,
      process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL,
      systemPrompt,
      userMessage,
      { reasoning_effort: 'low', max_completion_tokens: 700 },
      'Groq',
    );
  }

  const grokApiKey = process.env.GROK_API_KEY?.trim();
  if (grokApiKey) {
    return requestCompletion(
      GROK_API_URL,
      grokApiKey,
      process.env.GROK_MODEL?.trim() || DEFAULT_GROK_MODEL,
      systemPrompt,
      userMessage,
      { temperature: 0.5, max_tokens: 250 },
      'Grok',
    );
  }

  throw new Error('No assistant API key is configured');
}
