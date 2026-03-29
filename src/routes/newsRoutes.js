import { Router } from 'express';
import { aiOrchestratorService } from '../services/aiOrchestratorService.js';
import { getFeedByProfile } from '../services/feedService.js';
import { generateFinancialBriefing } from '../services/chatService.js';

const router = Router();

const allowedProfiles = new Set(['student', 'investor']);

function isValidProfileType(profileType) {
  return allowedProfiles.has(String(profileType || '').toLowerCase());
}

async function processArticleHandler(req, res) {
  try {
    const { articleText, profileType } = req.body;

    if (!articleText || typeof articleText !== 'string' || !articleText.trim()) {
      return res.status(400).json({
        error: 'articleText is required and must be a non-empty string'
      });
    }

    if (!isValidProfileType(profileType)) {
      return res.status(400).json({
        error: 'profileType must be either "student" or "investor"'
      });
    }

    const result = await aiOrchestratorService(articleText, profileType.toLowerCase());
    return res.status(200).json(result);
  } catch (error) {
    console.error('process-article error:', error);
    const statusCode = error?.statusCode || 500;
    const message =
      statusCode === 429
        ? 'AI quota exceeded. Please retry after some time.'
        : 'Failed to process article';

    return res.status(statusCode).json({
      error: message,
      details: error?.details || undefined
    });
  }
}

router.post('/process-article', processArticleHandler);
router.post('/news/process', processArticleHandler);

router.get('/feed', (req, res) => {
  try {
    const profile = String(req.query.profile || '').toLowerCase();

    if (!isValidProfileType(profile)) {
      return res.status(400).json({
        error: 'profile query must be either "student" or "investor"'
      });
    }

    const feed = getFeedByProfile(profile);
    return res.status(200).json(feed);
  } catch (error) {
    console.error('feed error:', error);
    return res.status(500).json({ error: 'Failed to fetch personalized feed' });
  }
});

router.get('/news/feed', (req, res) => {
  try {
    const profile = String(req.query.profile || '').toLowerCase();

    if (!isValidProfileType(profile)) {
      return res.status(400).json({
        error: 'profile query must be either "student" or "investor"'
      });
    }

    const feed = getFeedByProfile(profile);
    return res.status(200).json(feed);
  } catch (error) {
    console.error('news feed error:', error);
    return res.status(500).json({ error: 'Failed to fetch personalized feed' });
  }
});

async function chatHandler(req, res) {
  try {
    const { articleId, userMessage } = req.body;

    if (!articleId || typeof articleId !== 'string' || !articleId.trim()) {
      return res.status(400).json({
        error: 'articleId is required and must be a non-empty string'
      });
    }

    if (!userMessage || typeof userMessage !== 'string' || !userMessage.trim()) {
      return res.status(400).json({
        error: 'userMessage is required and must be a non-empty string'
      });
    }

    const response = await generateFinancialBriefing(articleId, userMessage);
    return res.status(200).json(response);
  } catch (error) {
    console.error('chat error:', error);
    const statusCode = error?.statusCode || 500;
    const message =
      statusCode === 429
        ? 'AI quota exceeded. Please retry after some time.'
        : 'Failed to generate chat response';

    return res.status(statusCode).json({
      error: message,
      details: error?.details || undefined
    });
  }
}

router.post('/chat', chatHandler);
router.post('/news/chat', chatHandler);

export default router;
