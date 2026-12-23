import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import SyllabusAnalyzer from "./pages/SyllabusAnalyzer";
import StudyPlan from "./pages/StudyPlan";
import Quiz from "./pages/Quiz";
import DoubtSolver from "./pages/DoubtSolver";
import Progress from "./pages/Progress";

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/analyzer"
            element={<SyllabusAnalyzer />}
          />

          <Route
            path="/study-plan"
            element={<StudyPlan />}
          />

          <Route
            path="/quiz"
            element={<Quiz />}
          />

          <Route
            path="/doubt"
            element={<DoubtSolver />}
          />

          <Route
            path="/progress"
            element={<Progress />}
          />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;