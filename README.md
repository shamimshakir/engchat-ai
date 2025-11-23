# Bangla to English Translation Practice App 🌐

A simple Node.js web application that helps you practice translating Bangla text to English with AI-powered feedback and evaluation using Google Gemini (FREE API).

## Features

- ✨ AI generates random Bangla sentences
- 📝 User inputs English translation
- 🤖 AI evaluates translation accuracy (0-100%)
- 💡 Provides constructive feedback
- 🔄 Suggests natural alternative phrasings in English
- 🎨 Clean, modern, and responsive UI

## Prerequisites

- Node.js (v14 or higher)
- A Google Gemini API key (FREE - no credit card required)

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd d:\laragon\www\engchat
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Edit `.env` and add your Gemini API key:
     ```
     GEMINI_API_KEY=your-actual-api-key-here
     PORT=4000
     ```

4. **Get a FREE Google Gemini API Key:**
   - Go to [Google AI Studio](https://aistudio.google.com/apikey)
   - Sign in with your Google account
   - Click "Get API Key" or "Create API Key"
   - Copy the key and paste it into your `.env` file
   - **No credit card required! Completely FREE!**

## Running the Application

1. **Start the server:**
   ```bash
   npm start
   ```

2. **Open your browser:**
   Navigate to `http://localhost:3000`

3. **Start practicing:**
   - Click "New Question" to generate a random Bangla sentence
   - Type your English translation
   - Press Enter or click "Submit Translation"
   - View your accuracy score and feedback
   - See alternative ways to phrase your translation

## How It Works

### Backend (server.js)
- **Express.js** server with two main API endpoints:
  - `POST /api/generate-bangla` - Uses Google Gemini to generate random Bangla sentences
  - `POST /api/evaluate-translation` - Uses Google Gemini to evaluate translations and provide feedback

### Frontend (public/index.html)
- Single-page application with a clean, gradient UI
- Real-time feedback with color-coded accuracy scores:
  - 🟢 90-100%: Excellent
  - 🔵 70-89%: Good
  - 🟡 50-69%: Fair
  - 🔴 Below 50%: Needs improvement

### AI Integration
- Uses Google Gemini 1.5 Flash model (FREE with generous quota)
- Generates authentic Bangla sentences in Bengali script
- Provides intelligent translation evaluation
- Suggests natural English alternatives
- **No cost - completely free to use!**

## Project Structure

```
engchat/
├── server.js           # Express server with API endpoints
├── package.json        # Node.js dependencies
├── .env               # Environment variables (create from .env.example)
├── .env.example       # Template for environment variables
├── .gitignore         # Git ignore file
├── README.md          # This file
└── public/
    └── index.html     # Frontend UI
```

## API Endpoints

### Generate Bangla Text
```
POST /api/generate-bangla
Response: { sessionId: string, banglaText: string }
```

### Evaluate Translation
```
POST /api/evaluate-translation
Body: { sessionId: string, userTranslation: string }
Response: {
  accuracyScore: number,
  correctTranslation: string,
  feedback: string,
  alternatives: string[]
}
```

## Troubleshooting

### "Failed to generate Bangla text" error
- Check that your Gemini API key is correctly set in `.env`
- Verify your API key is valid at https://aistudio.google.com/apikey
- Check your internet connection
- Ensure you haven't exceeded the free tier rate limits (very generous)

### Server won't start
- Make sure port 3000 is not already in use
- Try changing the PORT in `.env` to a different number
- Ensure all dependencies are installed with `npm install`

### Translation not submitting
- Make sure you've clicked "New Question" first
- Check that you've typed a translation before submitting
- Open browser console (F12) to check for errors

## Technologies Used

- **Backend:** Node.js, Express.js
- **AI:** Google Gemini 1.5 Flash (FREE API)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Other:** dotenv for environment configuration

## Future Enhancements

- Add user authentication and progress tracking
- Store translation history in a database
- Add difficulty levels (beginner, intermediate, advanced)
- Include pronunciation guides
- Add support for other language pairs
- Implement streak tracking and gamification

## License

ISC

## Support

For issues or questions, please check:
- Google Gemini API documentation: https://ai.google.dev/docs
- Node.js documentation: https://nodejs.org/docs

---

Happy learning! 🎓
