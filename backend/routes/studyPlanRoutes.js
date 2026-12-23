const express = require("express");

const {
  generateStudyPlan,
  getAllStudyPlans,
} = require("../controllers/studyPlanController");

const router = express.Router();

router.post("/generate", generateStudyPlan);

router.get("/", getAllStudyPlans);

module.exports = router;