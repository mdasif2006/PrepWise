import { useNavigate } from "react-router-dom";
import StatCard from "../components/StatCard";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBook,
  FaQuestionCircle,
  FaChartLine,
  FaCheckCircle,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const [progress, setProgress] = useState({
    completedTopics: [],
    quizzesAttempted: 0,
    averageScore: 0,
  });

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/progress"
      );

      setProgress(res.data);
    } catch (error) {
      console.error(error);
    }
  };

const cards = [
  {
    title: "Topics Completed",
    value: progress.completedTopics.length,
    icon: <FaCheckCircle size={30} />,
    path: "/progress",
  },
  {
    title: "Quizzes Attempted",
    value: progress.quizzesAttempted,
    icon: <FaQuestionCircle size={30} />,
    path: "/quiz",
  },
  {
    title: "Average Score",
    value: `${Math.round(progress.averageScore)}%`,
    icon: <FaChartLine size={30} />,
    path: "/progress",
  },
  {
    title: "Study Modules",
    value: 5,
    icon: <FaBook size={30} />,
    path: "/analyzer",
  },
];
    const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "12px",
  cursor: "pointer",
  fontSize: "15px",
  fontWeight: "600",
};
  return (
    <div style={{ padding: "30px" }}>
   <div
  style={{
    background:
    "linear-gradient(135deg,#2563eb,#7c3aed)",
    color: "white",
    padding: "40px",
    borderRadius: "25px",
    marginBottom: "30px",
  }}
>
  <h1
    style={{
      fontSize: "42px",
      marginBottom: "10px",
    }}
  >
    Welcome to PrepWise 🚀
  </h1>

  <p
    style={{
      fontSize: "18px",
      opacity: 0.9,
    }}
  >
    AI-Powered Learning Assistant for
    Students
  </p>
</div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
{cards.map((card) => (
  <div
    key={card.title}
    onClick={() => navigate(card.path)}
    style={{
      cursor: "pointer",
    }}
  >
    <StatCard
      title={card.title}
      value={card.value}
      icon={card.icon}
      color="#2563eb"
    />
  </div>
))}
      </div>

     <div
  style={{
    marginTop: "40px",
    background: "#fff",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  }}
>
  <h2
    style={{
      marginBottom: "20px",
      color: "#1e293b",
    }}
  >
    📈 Recent Activity
  </h2>

  {progress.completedTopics.length === 0 ? (
    <p>No activity yet.</p>
  ) : (
    progress.completedTopics.map((topic, index) => (
      <div
        key={index}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "12px 0",
          borderBottom: "1px solid #eee",
        }}
      >
        <div
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "#2563eb",
          }}
        />

        <span>
          Completed Topic:
          <strong> {topic}</strong>
        </span>
      </div>

      
    ))
  )}
</div>

<div
  style={{
    marginTop: "30px",
    background: "#fff",
    padding: "30px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  }}
>
  <h2
    style={{
      marginBottom: "20px",
      color: "#1e293b",
    }}
  >
    ⚡ Quick Actions
  </h2>

  <div
    style={{
      display: "flex",
      gap: "15px",
      flexWrap: "wrap",
    }}
  >
    <button
      onClick={() => navigate("/analyzer")}
      style={buttonStyle}
    >
      Analyze Syllabus
    </button>

    <button
      onClick={() => navigate("/study-plan")}
      style={buttonStyle}
    >
      Generate Plan
    </button>

    <button
      onClick={() => navigate("/quiz")}
      style={buttonStyle}
    >
      Create Quiz
    </button>

    <button
      onClick={() => navigate("/doubt")}
      style={buttonStyle}
    >
      Ask Doubt
    </button>
  </div>
</div>
    </div>
  );
}

export default Dashboard;