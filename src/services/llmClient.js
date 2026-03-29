const GEMINI_API_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

function extractTextContent(payload) {
  if (typeof payload !== 'string') {
    return '';
  }

  return payload.trim();
}

function removeMarkdownCodeFences(text) {
  if (!text.startsWith('```')) {
    return text;
  }

  const withoutStart = text.replace(/^```[a-zA-Z]*\n?/, '');
  return withoutStart.replace(/```$/, '').trim();
}

export function parseJsonFromModel(rawText) {
  const cleaned = removeMarkdownCodeFences(extractTextContent(rawText));
  return JSON.parse(cleaned);
}

function splitSystemAndUserMessages(messages) {
  const systemMessages = [];
  const userMessages = [];

  for (const message of messages) {
    if (!message || typeof message.content !== 'string') {
      continue;
    }

    if (message.role === 'system') {
      systemMessages.push(message.content);
      continue;
    }

    userMessages.push(message.content);
  }

  return {
    systemInstruction: systemMessages.join('\n\n').trim(),
    userPrompt: userMessages.join('\n\n').trim()
  };
}

export async function callGemini(messages) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing. Set it in your environment or .env file.');
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const { systemInstruction, userPrompt } = splitSystemAndUserMessages(messages);

  if (!userPrompt) {
    throw new Error('Gemini request must include at least one user message.');
  }

  const response = await fetch(`${GEMINI_API_BASE_URL}/${model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      systemInstruction: systemInstruction
        ? {
            parts: [{ text: systemInstruction }]
          }
        : undefined,
      contents: [
        {
          role: 'user',
          parts: [{ text: userPrompt }]
        }
      ],
      generationConfig: {
        temperature: 0.3
      }
    })
  });

  if (!response.ok) {
    const details = await response.text();
    const error = new Error(`Gemini API error ${response.status}: ${details}`);
    error.statusCode = response.status;
    error.details = details;
    throw error;
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts;
  const content = Array.isArray(parts)
    ? parts
        .map((part) => (typeof part?.text === 'string' ? part.text : ''))
        .join('')
        .trim()
    : '';

  if (!content) {
    throw new Error('Gemini response did not include message content.');
  }

  return content;
}
