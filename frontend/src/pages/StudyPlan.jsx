import { useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";

function StudyPlan() {
  const [examDate, setExamDate] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [topics, setTopics] = useState("");
  const [studyPlan, setStudyPlan] = useState("");

const generatePlan = async () => {
  console.log("Button clicked");

  try {
    const res = await axios.post(
      "http://localhost:5000/api/study-plan/generate",
      {
        examDate,
        hoursPerDay,
        topics,
      }
    );

    console.log(res.data);

    setStudyPlan(
  res.data.studyPlan || res.data.plan
);
  } catch (error) {
    console.error(error);
  }
};

  const downloadPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("PrepWise Study Plan", 20, 20);

  doc.setFontSize(12);

  const lines = doc.splitTextToSize(
    studyPlan,
    170
  );

  doc.text(lines, 20, 40);

  doc.save("PrepWise-StudyPlan.pdf");
};
return (
  <div
    style={{
      maxWidth: "900px",
      margin: "0 auto",
    }}
  >
    <div
      style={{
        background: "#fff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h1>📅 Study Plan Generator</h1>

      <input
        type="date"
        value={examDate}
        onChange={(e) =>
          setExamDate(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "10px",
          border: "1px solid #ddd",
        }}
      />

      <input
        type="number"
        placeholder="Hours Per Day"
        value={hoursPerDay}
        onChange={(e) =>
          setHoursPerDay(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "10px",
          border: "1px solid #ddd",
        }}
      />

      <textarea
        rows="6"
        placeholder="Enter topics..."
        value={topics}
        onChange={(e) =>
          setTopics(e.target.value)
        }
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          marginBottom: "20px",
        }}
      />

      <button
        onClick={generatePlan}
        style={{
          background: "#2563eb",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Generate Plan
      </button>
    </div>

    {studyPlan && (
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
        <h2>📚 Generated Study Plan</h2>

        <pre
          style={{
            whiteSpace: "pre-wrap",
            lineHeight: "1.8",
          }}
        >
          {studyPlan}
        </pre>

        <button
          onClick={downloadPDF}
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
          📄 Download PDF
        </button>
      </div>
    )}
  </div>
);
}

export default StudyPlan;