import { callGemini, parseJsonFromModel } from './llmClient.js';

function assertProcessArticleShape(result) {
  const validSentiments = new Set(['Bullish', 'Bearish', 'Neutral']);

  if (!result || typeof result !== 'object') {
    throw new Error('Invalid AI response: expected object.');
  }

  if (typeof result.title !== 'string' || !result.title.trim()) {
    throw new Error('Invalid AI response: title is missing.');
  }

  if (!validSentiments.has(result.sentiment)) {
    throw new Error('Invalid AI response: sentiment must be Bullish, Bearish, or Neutral.');
  }

  if (!Array.isArray(result.videoTimeline) || result.videoTimeline.length === 0) {
    throw new Error('Invalid AI response: videoTimeline must be a non-empty array.');
  }

  result.videoTimeline.forEach((item, index) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Invalid timeline item at index ${index}.`);
    }

    if (typeof item.timestamp !== 'string' || typeof item.text !== 'string' || typeof item.visualCue !== 'string') {
      throw new Error(`Invalid timeline fields at index ${index}.`);
    }
  });

  return result;
}

export async function aiOrchestratorService(articleText, profileType) {
  const messages = [
    {
      role: 'system',
      content:
        'You are an AI News Orchestrator for financial content. Return only valid JSON with keys: title, sentiment, videoTimeline. sentiment must be one of Bullish, Bearish, Neutral. videoTimeline must be an array of objects with timestamp, text, visualCue.'
    },
    {
      role: 'user',
      content:
        `Profile type: ${profileType}\n` +
        'Task: Analyze the article and create a 60-second video script timeline for this audience.\n' +
        'Output JSON format: {"title":"...","sentiment":"Bullish|Bearish|Neutral","videoTimeline":[{"timestamp":"0:00","text":"...","visualCue":"..."}]}\n' +
        `Article:\n${articleText}`
    }
  ];

  const modelOutput = await callGemini(messages);
  const parsed = parseJsonFromModel(modelOutput);
  return assertProcessArticleShape(parsed);
}
