# PrepWise – AI-Powered Learning Assistant

PrepWise is a full-stack AI-powered learning platform designed to help students prepare for examinations more effectively. It uses Google Gemini AI to simplify learning, generate personalized study plans, create quizzes, and provide academic assistance.

The platform helps students organize their preparation, understand important topics, practice questions, and track their learning progress in one place.

## Features

- **Syllabus Analyzer:** Analyzes syllabus content and identifies important topics using AI.
- **Study Plan Generator:** Creates personalized study schedules based on examination dates, available study hours, and selected topics.
- **AI Quiz Generator:** Generates multiple-choice questions for topic-wise practice.
- **AI Doubt Solver:** Provides AI-generated explanations for academic questions.
- **Progress Dashboard:** Tracks completed topics, quiz performance, average scores, and study streaks.
- **Revision Notes:** Generates AI-powered revision notes for effective preparation.
- **PDF Support:** Uploads syllabus PDFs for text extraction and further analysis.

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Google Gemini AI
- Multer
- PDF Parse

## Project Structure

```text
PrepWise/
├── backend/
│   ├── configs/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── App.jsx
│   ├── main.jsx
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd PrepWise
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| GEMINI_API_KEY | Google Gemini API key |

## AI Integration

PrepWise integrates Google Gemini AI through the `@google/genai` SDK to provide intelligent syllabus analysis, study planning, quiz generation, doubt solving, and revision notes.

## Future Improvements

- Personalized learning recommendations.
- Advanced performance analytics.
- Improved revision and practice features.
- More interactive learning tools.

## Author

**Asif**

---

*Built to make exam preparation smarter, simpler, and more effective using AI.*