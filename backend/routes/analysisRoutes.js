const express = require("express");

const {
  analyzeSyllabus,
  getAllAnalysis,
} = require("../controllers/analysisController");

const router = express.Router();

router.post("/syllabus", analyzeSyllabus);

router.get("/", getAllAnalysis);

module.exports = router;