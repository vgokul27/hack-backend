import { callGemini } from './llmClient.js';

export async function generateFinancialBriefing(articleId, userMessage) {
  const messages = [
    {
      role: 'system',
      content:
        'You are a financial intelligence assistant. Provide concise, practical, risk-aware analysis. Do not provide absolute guarantees. Keep response under 140 words.'
    },
    {
      role: 'user',
      content:
        `Article ID: ${articleId}\n` +
        'Context: The user is asking about an Economic Times style market news article.\n' +
        `User message: ${userMessage}`
    }
  ];

  const answer = await callGemini(messages);

  return {
    articleId,
    answer: answer.trim()
  };
}
