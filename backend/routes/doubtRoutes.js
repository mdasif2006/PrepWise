const express = require("express");

const {
  solveDoubt
} = require(
  "../controllers/doubtController"
);

const router = express.Router();

router.post(
  "/ask",
  solveDoubt
);

module.exports = router;