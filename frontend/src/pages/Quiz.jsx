import { useState } from "react";
import axios from "axios";

function Quiz() {
  const [topics, setTopics] = useState("");
  const [quiz, setQuiz] = useState("");
  const [loading, setLoading] = useState(false);

  const saveQuizAttempt = async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/progress/update-score",
      {
        score: 80,
      }
    );

    alert("Quiz saved successfully!");
  } catch (error) {
    console.error(error);
  }
};

  const generateQuiz = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/quiz/generate",
        { topics }
      );

      setQuiz(res.data.quiz);
    } catch (error) {
      console.error(error);
      alert("Failed to generate quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <div
        style={{
          background:
            "linear-gradient(135deg,#2563eb,#7c3aed)",
          color: "white",
          padding: "30px",
          borderRadius: "20px",
          marginBottom: "25px",
        }}
      >
        <h1>📝 AI Quiz Generator</h1>
        <p>Create practice quizzes instantly.</p>
      </div>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <textarea
          rows="8"
          placeholder="Enter topics..."
          value={topics}
          onChange={(e) =>
            setTopics(e.target.value)
          }
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "12px",
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={generateQuiz}
          style={{
            marginTop: "15px",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          {loading
            ? "Generating..."
            : "Generate Quiz"}
        </button>
      </div>

      {quiz && (
  <div
  style={{
    marginTop: "25px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "20px",
    boxShadow:
      "0 10px 25px rgba(0,0,0,0.08)",
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    }}
  >
    <h2
      style={{
        color: "#2563eb",
      }}
    >
      📝 Generated Quiz
    </h2>

    <span
      style={{
        background: "#dbeafe",
        color: "#2563eb",
        padding: "6px 12px",
        borderRadius: "10px",
      }}
    >
      AI Generated
    </span>
  </div>

  <div
    style={{
      background: "#f8fafc",
      padding: "20px",
      borderRadius: "15px",
      whiteSpace: "pre-wrap",
      lineHeight: "1.8",
      maxHeight: "700px",
      overflowY: "auto",
    }}
  >
    {quiz}
  </div>

  <button
  onClick={saveQuizAttempt}
  style={{
    marginTop: "20px",
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    cursor: "pointer",
  }}
>
  ✅ Save Quiz Attempt
</button>
</div>
      )}
    </div>
  );
}

export default Quiz;