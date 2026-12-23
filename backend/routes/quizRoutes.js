const express = require("express");

const {
  generateQuiz,
  getAllQuizzes,
} = require("../controllers/quizController");

const router = express.Router();

router.post("/generate", generateQuiz);

router.get("/", getAllQuizzes);

module.exports = router;
