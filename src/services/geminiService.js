// geminiService.js - Client-Side Service for Secure Multimodal Gemini Analysis via Vercel Serverless API

export const getStoredModel = () => {
  return 'gemini-3.8-flash';
};

export const setStoredModel = () => {
  // Sole model is locked to gemini-3.8-flash
};

/**
 * Queries the /api/models configuration for available models.
 */
export async function fetchAvailableModels() {
  return [
    { name: 'gemini-3.8-flash', displayName: 'Gemini 3.8 Flash', description: 'Sole Multimodal Vision Model' }
  ];
}

/**
 * Analyzes an image (base64) using the server-side serverless endpoint /api/analyze.
 * Credentials are kept strictly on the server via the GEMINI_API_KEY environment variable.
 * @param {string} base64Data - Base64-encoded image data.
 * @param {string} mimeType - e.g. "image/jpeg" or "image/png".
 * @returns {Promise<{ detected_setting: string, summary_reasoning: string, cards: Array }>}
 */
export async function analyzeSceneWithGemini(base64Data, mimeType = 'image/jpeg') {
  const selectedModel = getStoredModel().trim();

  let cleanBase64 = base64Data || '';
  if (cleanBase64.includes(',')) {
    cleanBase64 = cleanBase64.split(',')[1];
  }
  cleanBase64 = cleanBase64.replace(/[\r\n\s]/g, '');

  if (!cleanBase64) {
    throw new Error('Invalid image data. Please capture or upload a new photo.');
  }

  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      base64Data: cleanBase64,
      mimeType: mimeType || 'image/jpeg',
      model: selectedModel
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    if (response.status === 401 && errorData.error === 'NO_API_KEY') {
      throw new Error('NO_API_KEY');
    }
    throw new Error(errorData.message || `Scene analysis failed (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!data.cards || !Array.isArray(data.cards) || data.cards.length === 0) {
    throw new Error('Vision model did not generate communication cards.');
  }

  return data;
}
