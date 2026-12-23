import { Link, useLocation } from "react-router-dom";
import {
  FaChartPie,
  FaBook,
  FaCalendarAlt,
  FaQuestionCircle,
  FaClipboardList,
  FaChartLine,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      path: "/",
      icon: <FaChartPie />,
    },
    {
      name: "Analyzer",
      path: "/analyzer",
      icon: <FaBook />,
    },
    {
      name: "Study Plan",
      path: "/study-plan",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Quiz",
      path: "/quiz",
      icon: <FaClipboardList />,
    },
    {
      name: "Doubt Solver",
      path: "/doubt",
      icon: <FaQuestionCircle />,
    },
    {
      name: "Progress",
      path: "/progress",
      icon: <FaChartLine />,
    },
  ];

  return (
    <div
      className="w-72 min-h-screen p-6 text-white"
      style={{
        background:
          "linear-gradient(180deg,#0f172a,#1e293b)",
      }}
    >
      <h1
        className="text-3xl font-bold text-center mb-10"
      >
        🚀 PrepWise
      </h1>

      <div className="space-y-3">
        {menu.map((item) => {
          const active =
            location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300"
              style={{
                background: active
                  ? "#2563eb"
                  : "transparent",
                transform: active
                  ? "scale(1.02)"
                  : "scale(1)",
                boxShadow: active
                  ? "0 8px 20px rgba(37,99,235,0.4)"
                  : "none",
              }}
            >
              <span className="text-xl">
                {item.icon}
              </span>

              <span className="font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>

      <div
        style={{
          marginTop: "50px",
          padding: "15px",
          borderRadius: "15px",
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <h4>📚 Study Smart</h4>
        <p
          style={{
            fontSize: "14px",
            opacity: 0.8,
          }}
        >
          Analyze → Plan → Quiz → Track
        </p>
      </div>
    </div>
  );
}

export default Sidebar;