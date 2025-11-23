# EngChat - English Learning Platform 🎓

A comprehensive Node.js web application that helps you master English through two interactive AI-powered modules: Translation Practice and Grammar Practice, using Google Gemini (FREE API). Fully dockerized for easy deployment!

## Features

### 🌐 Translation Practice Module
- ✨ AI generates unique, real-life Bangla sentences (non-cliché content)
- 📝 User translates Bangla text to English
- 🤖 AI evaluates translation accuracy (0-100%)
- 💡 Provides constructive feedback and learning tips
- 🔄 Suggests natural alternative phrasings in English
- 🎯 4 difficulty levels: Basic, Intermediate, Advanced, Expert

### ✏️ Grammar Practice Module
- 📚 Three question types: Multiple Choice (MCQ), Fill-in-the-Blank, Text Answer
- 🎓 AI-generated grammar questions with context
- ✅ Instant evaluation and detailed explanations
- 💬 Personalized feedback for improvement
- 🎯 4 difficulty levels: Basic, Intermediate, Advanced, Expert

### 🎨 General Features
- Beautiful gradient UI with modern design
- Fully responsive layout for all devices
- Landing page with module selection
- Docker support with auto-reload for development
- Real-time AI feedback powered by Google Gemini 2.5 Flash

## Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose (for containerized deployment)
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

### Option 1: Using Docker (Recommended)

1. **Start the application with Docker Compose:**
   ```bash
   docker-compose up -d
   ```

2. **Open your browser:**
   Navigate to `http://localhost:4000`

3. **View logs:**
   ```bash
   docker logs engchat-app
   ```

4. **Stop the application:**
   ```bash
   docker-compose down
   ```

5. **Rebuild after changes (if needed):**
   ```bash
   docker-compose up -d --build
   ```

**Note:** With auto-reload enabled, changes to your code are reflected immediately without rebuilding!

### Option 2: Running Locally (Without Docker)

1. **Start the server:**
   ```bash
   npm start
   ```

2. **Or use development mode with auto-reload:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:4000`

## Using the Application

### Landing Page
- Choose between **Translation Practice** or **Grammar Practice** modules

### Translation Practice
- Select difficulty level (Basic/Intermediate/Advanced/Expert)
- Click "New Question" to generate a unique Bangla sentence
- Type your English translation
- Click "Submit Translation" or press Enter
- View your accuracy score (0-100%) and detailed feedback
- See alternative ways to phrase your translation

### Grammar Practice
- Select difficulty level (Basic/Intermediate/Advanced/Expert)
- Click "New Question" to generate a grammar question
- Answer MCQ by selecting an option, or type your answer for fill-in-blank/text questions
- Click "Submit Answer" to get instant evaluation
- Read detailed explanations and feedback

## How It Works

### Backend (server.js)
- **Express.js** server with REST API endpoints:
  - `POST /api/generate-bangla` - Generates unique Bangla sentences based on difficulty
  - `POST /api/evaluate-translation` - Evaluates translations with detailed feedback
  - `POST /api/generate-grammar-question` - Generates grammar questions (MCQ/Fill-in-blank/Text)
  - `POST /api/evaluate-grammar-answer` - Evaluates grammar answers with explanations

### Frontend
- **index.html** - Landing page with module selection
- **translation.html** - Translation practice interface with difficulty selector
- **grammar.html** - Grammar practice interface with dynamic question rendering
- Clean, gradient UI with modern design
- Real-time feedback with color-coded accuracy scores:
  - 🟢 90-100%: Excellent
  - 🔵 70-89%: Good
  - 🟡 50-69%: Fair
  - 🔴 Below 50%: Needs improvement

### AI Integration
- Uses **Google Gemini 2.5 Flash** model (FREE with generous quota)
- Generates authentic, unique Bangla sentences (non-cliché)
- Creates contextual grammar questions with varying difficulty
- Provides intelligent evaluation with detailed explanations
- Suggests natural English alternatives and learning tips
- **No cost - completely free to use!**

### Docker Setup
- **Dockerfile** - Alpine-based Node.js 18 image for minimal size
- **docker-compose.yml** - Orchestrates the container with volume mounting
- **Nodemon** - Auto-reload enabled for development
- Volume mounting for live code changes without rebuilding

## Project Structure

```
engchat/
├── server.js              # Express server with all API endpoints
├── package.json           # Node.js dependencies and scripts
├── .env                   # Environment variables (create from .env.example)
├── .env.example           # Template for environment variables
├── .gitignore             # Git ignore file
├── README.md              # This file
├── Dockerfile             # Docker image definition
├── docker-compose.yml     # Docker Compose configuration
├── .dockerignore          # Files to exclude from Docker image
└── public/
    ├── index.html         # Landing page with module selection
    ├── translation.html   # Translation practice module UI
    └── grammar.html       # Grammar practice module UI
```

## API Endpoints

### Translation Module

#### Generate Bangla Text
```
POST /api/generate-bangla
Body: { difficulty: "basic" | "intermediate" | "advanced" | "expert" }
Response: { sessionId: string, banglaText: string }
```

#### Evaluate Translation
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

### Grammar Module

#### Generate Grammar Question
```
POST /api/generate-grammar-question
Body: { difficulty: "basic" | "intermediate" | "advanced" | "expert" }
Response: {
  sessionId: string,
  type: "mcq" | "fill-in-blank" | "text",
  question: string,
  options?: string[],  // Only for MCQ type
  correctAnswer: string
}
```

#### Evaluate Grammar Answer
```
POST /api/evaluate-grammar-answer
Body: { sessionId: string, userAnswer: string }
Response: {
  isCorrect: boolean,
  correctAnswer: string,
  explanation: string,
  feedback: string
}
```

## Troubleshooting

### Docker Issues

#### Container not starting
- Check if Docker Desktop is running
- Verify port 4000 is not in use: `netstat -ano | grep :4000`
- Check container logs: `docker logs engchat-app`
- Restart Docker Desktop and try again

#### Changes not reflecting
- Ensure volume mounting is working: `docker inspect engchat-app`
- Check nodemon is running: `docker logs engchat-app`
- Try rebuilding: `docker-compose up -d --build`

### API Issues

#### "Failed to generate text" error
- Check that your Gemini API key is correctly set in `.env`
- Verify your API key is valid at https://aistudio.google.com/apikey
- Check container logs: `docker logs engchat-app`
- Ensure you haven't exceeded the free tier rate limits (very generous)

#### Server won't start
- Make sure port 4000 is not already in use
- Try changing the PORT in `.env` to a different number
- Ensure all dependencies are installed with `npm install`
- Check `.env` file exists and contains GEMINI_API_KEY

### UI Issues

#### Questions not loading
- Make sure you've selected a difficulty level
- Check browser console (F12) for errors
- Verify server is running: check Docker logs or terminal output
- Clear browser cache and refresh

#### Answers not submitting
- Ensure you've clicked "New Question" first to generate content
- For MCQ, select an option before submitting
- For text answers, type something before submitting
- Check browser console (F12) for JavaScript errors

## Technologies Used

- **Backend:** Node.js 18, Express.js
- **AI:** Google Gemini 2.5 Flash (FREE API)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **DevOps:** Docker, Docker Compose
- **Development Tools:** Nodemon (auto-reload)
- **Other:** dotenv for environment configuration

## Docker Commands Reference

```bash
# Start the application
docker-compose up -d

# Stop the application
docker-compose down

# View logs
docker logs engchat-app

# Follow logs in real-time
docker logs -f engchat-app

# Rebuild and restart
docker-compose up -d --build

# Restart container
docker-compose restart

# View running containers
docker ps

# Access container shell
docker exec -it engchat-app sh
```

## Development

### Local Development (Without Docker)
```bash
npm install
npm run dev  # Uses nodemon for auto-reload
```

### Docker Development (With Auto-reload)
- Make changes to any file
- Changes are automatically reflected (no rebuild needed)
- Frontend changes: Just refresh browser
- Backend changes: Nodemon automatically restarts server

## Future Enhancements

- ✅ ~~Add difficulty levels~~ (Completed)
- ✅ ~~Create separate grammar module~~ (Completed)
- ✅ ~~Dockerize the application~~ (Completed)
- 🔄 Add user authentication and progress tracking
- 🔄 Store practice history in a database
- 🔄 Include pronunciation guides with audio
- 🔄 Add vocabulary building module
- 🔄 Support for other language pairs
- 🔄 Implement streak tracking and gamification
- 🔄 Add listening comprehension exercises
- 🔄 Create mobile app version

## License

ISC

## Support

For issues or questions, please check:
- Google Gemini API documentation: https://ai.google.dev/docs
- Node.js documentation: https://nodejs.org/docs

---

Happy learning! 🎓
