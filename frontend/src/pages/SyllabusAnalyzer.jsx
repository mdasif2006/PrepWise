import { useState } from "react";
import axios from "axios";

function SyllabusAnalyzer() {
  const [syllabus, setSyllabus] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const markComplete = async (topic) => {
  try {
    await axios.post(
      "http://localhost:5000/api/progress/complete-topic",
      {
        topic,
      }
    );

    alert("Topic marked completed!");
  } catch (error) {
    console.error(error);
  }
};

  const analyzeSyllabus = async () => {
    try {
      setLoading(true);

const res = await axios.post(
  "http://localhost:5000/api/analyze/syllabus",
  {
    syllabusText: syllabus,
  }
);
      setAnalysis(
        res.data.analysis ||
        res.data.result ||
        ""
      );
    } catch (error) {
      console.error(error);
      alert("Failed to analyze syllabus");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      {/* Hero Section */}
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
        <h1>📚 AI Syllabus Analyzer</h1>
        <p>
          Analyze your syllabus and find the
          most important topics instantly.
        </p>
      </div>

      {/* Input Card */}
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <textarea
          rows="10"
          placeholder="Paste your syllabus here..."
          value={syllabus}
          onChange={(e) =>
            setSyllabus(e.target.value)
          }
          style={{
            width: "100%",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            fontSize: "15px",
          }}
        />

        <button
          onClick={analyzeSyllabus}
          style={{
            marginTop: "15px",
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          {loading
            ? "Analyzing..."
            : "Analyze Syllabus"}
        </button>
      </div>

      {/* Output Card */}
      {analysis && (
        <div
        
          style={{
            marginTop: "30px",
            background: "#fff",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
            <button
  onClick={() => markComplete("Normalization")}
  style={{
    marginTop: "20px",
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "10px",
    cursor: "pointer",
  }}
>
  ✅ Mark Complete
</button>
          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2
              style={{
                color: "#2563eb",
              }}
            >
              📊 Analysis Result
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
            {analysis}
          </div>
        </div>
      )}
    </div>
  );
}

export default SyllabusAnalyzer;