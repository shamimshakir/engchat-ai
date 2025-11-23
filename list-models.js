const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log('API Key (last 4 chars):', apiKey ? apiKey.slice(-4) : 'NOT FOUND');
    console.log('API Key length:', apiKey ? apiKey.length : 0);
    console.log('\nAttempting to list available models...\n');
    
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json();
    
    if (data.error) {
      console.error('❌ Error:', data.error.message);
      console.error('Status:', data.error.status);
      console.error('\nYour API key appears to be invalid or expired.');
      console.error('Please get a new API key from: https://aistudio.google.com/apikey');
    } else if (data.models) {
      console.log('✅ Available models:\n');
      data.models.forEach(model => {
        console.log(`- ${model.name}`);
        if (model.supportedGenerationMethods) {
          console.log(`  Methods: ${model.supportedGenerationMethods.join(', ')}`);
        }
      });
    } else {
      console.log('Response:', JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

listModels();
