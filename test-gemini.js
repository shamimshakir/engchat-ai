const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testModels() {
  console.log('Testing different Gemini models...\n');
  
  const modelsToTry = [
    'gemini-pro',
    'gemini-1.5-pro',
    'gemini-1.5-flash',
    'gemini-1.5-flash-8b',
    'models/gemini-pro',
    'models/gemini-1.5-flash'
  ];
  
  for (const modelName of modelsToTry) {
    try {
      console.log(`Trying model: ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent('Say hello in Bengali');
      const text = result.response.text();
      console.log(`✅ SUCCESS with ${modelName}`);
      console.log(`Response: ${text}\n`);
      break; // Stop after first success
    } catch (error) {
      console.log(`❌ FAILED with ${modelName}: ${error.message}\n`);
    }
  }
}

testModels();
