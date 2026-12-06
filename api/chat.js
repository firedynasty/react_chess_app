// Vercel Serverless Function for OpenAI Chat
// Environment variables (set in Vercel dashboard):
// - OPENAI_API_KEY: Your OpenAI API key (server-side only, NOT exposed to client)
// - GEMINI_API_KEY: Your Gemini API key, used when the request's model starts with "gemini"
// - ACCESS_CODE: Password users must enter to use Stanley's key

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, model, accessCode, userApiKey } = req.body;

  // gemini-* models go to Google's OpenAI-compatible endpoint; everything else to OpenAI
  const useGemini = typeof model === 'string' && model.indexOf('gemini') === 0;
  const providerName = useGemini ? 'Gemini' : 'OpenAI';

  // Determine which API key to use
  let apiKey;

  if (userApiKey) {
    // User provided their own API key
    apiKey = userApiKey;
  } else if (accessCode) {
    // User wants to use Stanley's key - validate access code
    const validAccessCode = process.env.ACCESS_CODE;
    if (accessCode !== validAccessCode) {
      return res.status(401).json({ error: 'Invalid access code' });
    }
    apiKey = useGemini ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY;
  } else {
    return res.status(400).json({ error: 'No API key or access code provided' });
  }

  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    // Use standard Chat Completions API
    const endpoint = useGemini
      ? 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'
      : 'https://api.openai.com/v1/chat/completions';
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model || 'gpt-4o-mini',
        max_tokens: 4096,
        messages: messages,
      }),
    });

    const responseText = await response.text();
    console.log(providerName + ' response status:', response.status);

    if (!response.ok) {
      let errorMessage = providerName + ' API request failed';
      try {
        const errorData = JSON.parse(responseText);
        const e0 = Array.isArray(errorData) ? errorData[0] : errorData;   // Gemini wraps errors in an array
        errorMessage = e0?.error?.message || errorMessage;
      } catch (e) {
        errorMessage = responseText || errorMessage;
      }
      throw new Error(errorMessage);
    }

    const data = JSON.parse(responseText);
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error('Unexpected response structure:', data);
      throw new Error('Unexpected response from ' + providerName);
    }
    const assistantContent = data.choices[0].message.content;

    return res.status(200).json({ content: assistantContent });
  } catch (error) {
    console.error(providerName + ' API error:', error);
    return res.status(500).json({ error: error.message || 'Failed to get response from ' + providerName });
  }
}
