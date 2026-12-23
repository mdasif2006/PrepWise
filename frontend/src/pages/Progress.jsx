import { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Progress() {
  const [progress, setProgress] = useState(null);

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

  if (!progress)
    return <h2>Loading...</h2>;

const chartData = [
  {
    name: "Topics",
    value: progress.completedTopics.length,
  },
  {
    name: "Quizzes",
    value: progress.quizzesAttempted,
  },
  {
    name: "Avg Score",
    value: Math.round(progress.averageScore),
  },
  {
    name: "Streak",
    value: progress.studyStreak,
  },
];

  return (
    <div style={{ padding: "20px" }}>
      <h1
        style={{
          fontSize: "36px",
          marginBottom: "25px",
        }}
      >
        📈 Progress Tracker
      </h1>

      {/* Stats Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h3>📚 Topics Completed</h3>

          <h1
            style={{
              color: "#2563eb",
            }}
          >
            {progress.completedTopics.length}
          </h1>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h3>📝 Quizzes Attempted</h3>

          <h1
            style={{
              color: "#16a34a",
            }}
          >
            {progress.quizzesAttempted}
          </h1>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h3>🎯 Average Score</h3>

          <h1
            style={{
              color: "#dc2626",
            }}
          >
            {Math.round(
              progress.averageScore
            )}
            %
          </h1>
        </div>

        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          <h3>🔥 Study Streak</h3>

          <h1
            style={{
              color: "#f59e0b",
            }}
          >
            {progress.studyStreak}
          </h1>
        </div>
      </div>

      {/* Chart */}

      <div
        style={{
          background: "#fff",
          marginTop: "30px",
          padding: "25px",
          borderRadius: "20px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <h2>
          📊 Performance Analytics
        </h2>

        <div
          style={{
            width: "100%",
            height: "300px",
          }}
        >
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />

        <Bar dataKey="value" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Topics */}

      <div
        style={{
          background: "#fff",
          marginTop: "30px",
          padding: "25px",
          borderRadius: "20px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        <h2>✅ Completed Topics</h2>

        {progress.completedTopics.length === 0 ? (
          <p>No topics completed yet.</p>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            {progress.completedTopics.map(
              (topic, index) => (
                <span
                  key={index}
                  style={{
                    background:
                      "#dcfce7",
                    color: "#166534",
                    padding:
                      "10px 15px",
                    borderRadius:
                      "20px",
                  }}
                >
                  {topic}
                </span>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Progress;