// api/analyze.js - Vercel Serverless Function for Secure Multimodal Gemini Analysis

const PROMPT_TEXT = `
You are an expert Assistive Technology & Augmentative and Alternative Communication (AAC) Specialist.
Analyze this photo of the user's current physical environment.
Generate 8 direct, high-intent, first-person phrases that a non-verbal person in this exact situation would want to say.

Adhere to the Fitzgerald Key AAC color standard:
- "urgent": Immediate needs, health, pain, bathroom, safety, stops (Red).
- "verbs": Action requests, help, movement (Green).
- "feelings": Sensory state (too loud/hot), feelings, descriptors (Blue).
- "nouns": Objects, items, food, tools seen (Orange).
- "social": Polite social expressions, greetings, thanks (Pink).
- "questions": Inquiries about time, location, next steps (Purple).

Respond ONLY with a JSON object matching this structure:
{
  "detected_setting": "Short title of setting (e.g. Dining Table, Classroom Desk, Clinic)",
  "summary_reasoning": "1 brief sentence explaining why these phrases were selected based on objects in the photo.",
  "cards": [
    {
      "id": "c1",
      "label": "Short 2-3 word button label",
      "phrase": "Complete natural spoken sentence",
      "emoji": "💧",
      "category": "Need | Request | Feeling | Social | Question | Object",
      "fitzgerald": "urgent | verbs | feelings | nouns | social | questions"
    }
  ]
}
`.trim();

function mapCategoryToFitzgerald(category) {
  const cat = (category || '').toLowerCase();
  if (cat.includes('need') || cat.includes('urgent')) return 'urgent';
  if (cat.includes('request') || cat.includes('action') || cat.includes('verb')) return 'verbs';
  if (cat.includes('feeling') || cat.includes('state') || cat.includes('sensory')) return 'feelings';
  if (cat.includes('social') || cat.includes('greet')) return 'social';
  if (cat.includes('question') || cat.includes('ask')) return 'questions';
  return 'nouns';
}

function extractJson(rawText) {
  if (!rawText) return null;
  try {
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    const cleanJson = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson);
  } catch (err) {
    return null;
  }
}

const ALLOWED_ORIGINS = new Set([
  'https://context-aac.vercel.app',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173'
]);

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.has(origin)) return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

export const config = {
  maxDuration: 30
};

export default async function handler(req, res) {
  // Restrict browser cross-origin access to production and localhost dev origins.
  // Note: CORS is a browser-enforced policy, not an authentication mechanism.
  const origin = req.headers?.origin;
  res.setHeader('Vary', 'Origin');
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED', message: 'Only POST requests are allowed.' });
  }

  // Support JSON body in Vercel or parsed body
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'INVALID_JSON', message: 'Request body must be valid JSON.' });
    }
  }
  body = body || {};

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();

  if (!apiKey) {
    return res.status(401).json({
      error: 'NO_API_KEY',
      message: 'No Google Gemini API key configured on the server. Set the GEMINI_API_KEY environment variable in Vercel or local .env.local.'
    });
  }

  let cleanBase64 = body.base64Data || body.imageBase64 || '';
  if (cleanBase64.includes(',')) {
    cleanBase64 = cleanBase64.split(',')[1];
  }
  cleanBase64 = cleanBase64.replace(/[\r\n\s]/g, '');

  if (!cleanBase64) {
    return res.status(400).json({
      error: 'INVALID_IMAGE',
      message: 'Image data is required as a base64 string.'
    });
  }

  const mimeType = body.mimeType || 'image/jpeg';
  const SOLE_MODEL = 'gemini-3.8-flash';

  const payload = {
    contents: [
      {
        parts: [
          { text: PROMPT_TEXT },
          {
            inlineData: {
              mimeType,
              data: cleanBase64
            }
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: 'application/json'
    }
  };

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${SOLE_MODEL}:generateContent?key=${apiKey}`;

  let response;
  try {
    // 20-second request timeout safely below Vercel's 30-second function limit
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000)
    });
  } catch (fetchErr) {
    if (fetchErr.name === 'TimeoutError' || fetchErr.name === 'AbortError') {
      return res.status(504).json({
        error: 'TIMEOUT',
        message: 'Gemini 3.8 Flash request timed out after 20 seconds. Please try again.'
      });
    }
    return res.status(502).json({
      error: 'NETWORK_ERROR',
      message: `Failed to connect to Google Gemini API: ${fetchErr.message}`
    });
  }

  if (!response.ok) {
    const errorText = await response.text();
    let errorMsg = `HTTP ${response.status} from Google Gemini API`;
    try {
      const errorJson = JSON.parse(errorText);
      if (errorJson.error?.message) {
        errorMsg = errorJson.error.message;
      }
    } catch {}

    if (response.status === 401 || response.status === 403 || errorMsg.includes('API_KEY_INVALID') || errorMsg.toLowerCase().includes('api key not valid')) {
      return res.status(401).json({
        error: 'AUTH_ERROR',
        message: errorMsg
      });
    }

    if (errorMsg.includes('prepayment credits are depleted') || errorMsg.includes('billing')) {
      return res.status(402).json({
        error: 'CREDIT_DEPLETED',
        message: 'Google Cloud project prepayment credits are depleted. Please check billing for the configured server GEMINI_API_KEY.'
      });
    }

    return res.status(response.status >= 400 && response.status < 500 ? response.status : 502).json({
      error: 'GEMINI_ERROR',
      message: errorMsg
    });
  }

  let responseData;
  try {
    responseData = await response.json();
  } catch {
    return res.status(502).json({
      error: 'INVALID_RESPONSE',
      message: 'Failed to parse JSON response from Gemini API.'
    });
  }

  const rawText = responseData.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    return res.status(502).json({
      error: 'EMPTY_RESPONSE',
      message: 'Gemini 3.8 Flash did not return text output for this image.'
    });
  }

  const parsed = extractJson(rawText);
  if (!parsed || !Array.isArray(parsed.cards)) {
    return res.status(502).json({
      error: 'PARSE_ERROR',
      message: 'Failed to parse AI response into structured AAC cards.',
      raw: rawText.slice(0, 500)
    });
  }

  const processedCards = parsed.cards.map((c, i) => ({
    id: c.id || `gemini-tile-${Date.now()}-${i}`,
    label: c.label || 'Tile',
    phrase: c.phrase || c.label || 'Hello',
    emoji: c.emoji || '💬',
    category: c.category || 'General',
    fitzgerald: c.fitzgerald || mapCategoryToFitzgerald(c.category)
  }));

  return res.status(200).json({
    detected_setting: parsed.detected_setting || 'Analyzed Scene',
    summary_reasoning: parsed.summary_reasoning || `Analyzed using ${SOLE_MODEL}.`,
    cards: processedCards
  });
}
