require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./configs/db");

const uploadRoutes = require("./routes/uploadRoutes");

const analysisRoutes =
require("./routes/analysisRoutes");

const studyPlanRoutes =
require("./routes/studyPlanRoutes");

const quizRoutes =
require("./routes/quizRoutes");

const doubtRoutes =
require("./routes/doubtRoutes");

const progressRoutes =
require("./routes/progressRoutes");

const revisionRoutes =
require("./routes/revisionRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/upload", uploadRoutes);
app.use(
  "/api/analyze",
  analysisRoutes
);

app.use(
  "/api/study-plan",
  studyPlanRoutes
);

app.use(
  "/api/quiz",
  quizRoutes
);

app.use(
  "/api/doubt",
  doubtRoutes
);

app.use(
  "/api/progress",
  progressRoutes
);

app.use(
  "/api/revision",
  revisionRoutes
);

app.use("/api/quiz", quizRoutes);

app.get("/", (req, res) => {
  res.send("Smart Prep AI Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});