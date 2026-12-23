import { useState } from "react";
import axios from "axios";

function DoubtSolver() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askDoubt = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/doubt/ask",
        {
          question,
        }
      );

      setAnswer(res.data.answer);
    } catch (error) {
      console.error(error);
      alert("Failed to solve doubt");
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
        <h1>🤖 AI Doubt Solver</h1>
        <p>Ask anything and get instant explanations.</p>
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
          rows="6"
          placeholder="Ask your doubt..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "12px",
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={askDoubt}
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
            ? "Thinking..."
            : "Solve Doubt"}
        </button>
      </div>

      {answer && (
        <div
          style={{
            marginTop: "25px",
            background: "#fff",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              color: "#2563eb",
              marginBottom: "15px",
            }}
          >
            🤖 AI Explanation
          </h2>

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
            {answer}
          </div>
        </div>
      )}
    </div>
  );
}

export default DoubtSolver;