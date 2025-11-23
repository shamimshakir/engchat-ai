const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 4000;

// Debug: Check API key
console.log('Gemini API Key loaded (last 4 chars):', process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.slice(-4) : 'NOT FOUND');

// Initialize Gemini with the correct model name (must include "models/" prefix)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
  model: "models/gemini-2.5-flash",
  generationConfig: {
    temperature: 0.9,
  }
});
console.log('Using model: gemini-2.5-flash (FREE)');

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Store current session data (in production, use a database)
let sessions = {};

// Endpoint to generate a random Bangla text
app.post('/api/generate-bangla', async (req, res) => {
  try {
    const { difficulty = 'intermediate' } = req.body;
    
    // Define difficulty-specific instructions
    const difficultyInstructions = {
      basic: 'Generate a VERY SIMPLE Bangla sentence using basic vocabulary (like greetings, family, food, colors). Keep it short (5-8 words maximum). Suitable for absolute beginners.',
      intermediate: 'Generate a common everyday Bangla sentence about daily activities, work, school, or casual conversations. Use moderate vocabulary (10-15 words). Suitable for intermediate learners.',
      advanced: 'Generate a complex Bangla sentence with advanced grammar, compound sentences, or descriptive language. Can include abstract concepts, emotions, or detailed descriptions (15-20 words).',
      expert: 'Generate a sophisticated Bangla sentence using literary language, idioms, proverbs, or formal/academic tone. Include cultural references or complex grammatical structures (20+ words).'
    };
    
    const instruction = difficultyInstructions[difficulty] || difficultyInstructions.intermediate;
    
    const prompt = `You are a helpful assistant that generates Bangla sentences for English translation practice.

Difficulty Level: ${difficulty.toUpperCase()}
Instructions: ${instruction}

Generate a random Bangla sentence (write in Bangla script/Bengali script). Just return the sentence, nothing else. No English translation.`;

    const result = await model.generateContent(prompt);
    const banglaText = result.response.text().trim();
    
    // Store the session
    const sessionId = Date.now().toString();
    sessions[sessionId] = { banglaText, difficulty };

    res.json({ 
      sessionId,
      banglaText 
    });
  } catch (error) {
    console.error('Error generating Bangla text:', error);
    res.status(500).json({ error: 'Failed to generate Bangla text' });
  }
});

// Endpoint to evaluate translation
app.post('/api/evaluate-translation', async (req, res) => {
  try {
    const { sessionId, userTranslation } = req.body;
    
    if (!sessionId || !sessions[sessionId]) {
      return res.status(400).json({ error: 'Invalid session' });
    }

    const { banglaText } = sessions[sessionId];

    const prompt = `You are an expert language teacher evaluating Bangla to English translations. 

Your task:
1. Compare the user's English translation with the original Bangla text
2. Provide an accuracy score (0-100%)
3. Give constructive feedback
4. Suggest 2-3 natural alternative ways to phrase the translation in English

Bangla text: ${banglaText}

User's English translation: ${userTranslation}

Format your response as valid JSON with this exact structure:
{
  "accuracyScore": <number 0-100>,
  "correctTranslation": "<the most accurate English translation>",
  "feedback": "<brief constructive feedback>",
  "alternatives": ["<alternative 1>", "<alternative 2>", "<alternative 3>"]
}

Return ONLY the JSON object, no additional text.`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    
    // Extract JSON from response (remove markdown code blocks if present)
    let jsonText = responseText;
    if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    }
    
    const evaluation = JSON.parse(jsonText);

    res.json(evaluation);
  } catch (error) {
    console.error('Error evaluating translation:', error);
    res.status(500).json({ error: 'Failed to evaluate translation' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
