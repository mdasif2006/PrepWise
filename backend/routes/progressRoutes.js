const express = require("express");

const {
  getProgress,
  completeTopic,
  updateQuizScore,
} = require("../controllers/progressController");

const router = express.Router();

router.get("/", getProgress);

router.post("/topic", completeTopic);

router.post("/quiz", updateQuizScore);

module.exports = router;