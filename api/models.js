// api/models.js - Vercel Serverless Function for listing available Gemini models

const SOLE_MODEL = [
  { name: 'gemini-3.8-flash', displayName: 'Gemini 3.8 Flash', description: 'Sole Multimodal Vision Model' }
];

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

export default async function handler(req, res) {
  // Restrict browser cross-origin access to production and localhost dev origins.
  // Note: CORS is a browser-enforced policy, not an authentication mechanism.
  const origin = req.headers?.origin;
  res.setHeader('Vary', 'Origin');
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  return res.status(200).json({ models: SOLE_MODEL });
}
