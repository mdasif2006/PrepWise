PrepWise -- AI-Powered Learning Assistant
PrepWise is a full-stack learning assistant designed to help students
prepare for examinations. It combines a React-based interface with a
Node.js/Express backend, MongoDB for data storage, and Google Gemini AI
for learning support.

Students can analyze syllabus content, generate study plans and quizzes,
ask academic questions, and view learning progress.
Features
- Syllabus Analyzer: Submit syllabus text and use Gemini AI to
  identify important topics and generate an analysis.
- Study Plan Generator: Generate a study schedule using the
  examination date, available study hours, and selected topics. The
  frontend also supports exporting a plan as a PDF.
- AI Quiz Generator: Generate multiple-choice questions for
  selected topics.
- AI Doubt Solver: Ask academic questions and receive AI-generated
  explanations.
- Progress Dashboard: View learning statistics such as completed
  topics, quiz activity, average score, and study streak.
- Revision Notes API: Generate and retrieve AI-generated revision
  notes through the backend.
- Syllabus PDF Upload API: Upload a syllabus PDF for text
  extraction and further processing.
Tech Stack
Frontend
- React 19
- Vite
- React Router
- Axios
- Tailwind CSS
- Recharts
- jsPDF
- React Icons
Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Google GenAI SDK
- Multer
- pdf-parse
- dotenv
Project Structure
PrepWise/
├── backend/
│   ├── configs/             # Database configuration
│   ├── controllers/         # Request handlers and application logic
│   ├── models/              # Mongoose models
│   ├── routes/              # REST API routes
│   ├── services/            # Gemini AI and PDF processing services
│   ├── server.js            # Express application entry point
│   ├── package.json
│   └── .env                 # Local environment variables (create this)
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── layouts/         # Application layouts
│   │   ├── pages/           # Dashboard and feature pages
│   │   ├── services/        # API client
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
Prerequisites
Install the following before running the project:
- Node.js: 20.19+ or 22.12+ (required by the Vite version in
  this project)
- npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- A Google Gemini API key
Check your installed versions:
node -v
npm -v
Installation and Setup
1. Clone the repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd PrepWise
Alternatively, download the repository ZIP and extract it.
2. Configure the backend
Open a terminal in the backend folder:
cd backend
npm install
Create a .env file inside the backend folder:
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
Replace the placeholder values with your own MongoDB connection string
and Gemini API key.

Important: Do not commit .env or expose API keys, database
credentials, or other secrets in a public repository.

Start the backend development server:
npm run dev
The backend runs on:
http://localhost:5000
The root endpoint can be checked at http://localhost:5000/.
3. Configure the frontend
Open a second terminal from the project root:
cd frontend
npm install
Start the Vite development server:
npm run dev
Open the local URL printed by Vite. The default URL is:
http://localhost:5173
The frontend API client currently targets:
http://localhost:5000/api
Keep the backend running while using the application.
Available Scripts
Backend (backend/)
  Command         Description
  npm install   Install backend dependencies
npm run dev   Start the server with Nodemon
npm start     Start the server with Node.js
Frontend (frontend/)
  Command             Description
  npm install       Install frontend dependencies
npm run dev       Start the Vite development server
npm run build     Create a production build
npm run preview   Preview the production build locally
npm run lint      Run Oxlint
Backend API Endpoints
All endpoints are served from http://localhost:5000.

  Feature                   Method   Endpoint
  Upload syllabus PDF       POST     /api/upload/syllabus
Analyze syllabus text     POST     /api/analyze/syllabus
Get syllabus analyses     GET      /api/analyze
Generate study plan       POST     /api/study-plan/generate
Get study plans           GET      /api/study-plan
Generate quiz             POST     /api/quiz/generate
Get quizzes               GET      /api/quiz
Ask an AI doubt           POST     /api/doubt/ask
Get progress              GET      /api/progress
Mark a topic complete     POST     /api/progress/topic
Update quiz progress      POST     /api/progress/quiz
Generate revision notes   POST     /api/revision/generate
Get revision notes        GET      /api/revision
Syllabus PDF upload
The upload endpoint expects a multipart/form-data request with a file
field named:
file
AI Integration
The backend centralizes Google Gemini requests in:
backend/services/geminiService.js
The service uses the @google/genai SDK and the
gemini-flash-lite-latest model. It reads the API key from the
GEMINI_API_KEY environment variable and retries failed generation
requests.
Database
PrepWise uses MongoDB with Mongoose models for application data,
including:
- Users
- Subjects
- Syllabus content
- Previous-year questions
- Syllabus analysis
- Study plans
- Quizzes
- Revision notes
- Learning progress
