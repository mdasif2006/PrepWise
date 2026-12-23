const express = require("express");

const {
  generateRevisionNotes,
  getAllRevisionNotes,
} = require("../controllers/revisionController");

const router = express.Router();

router.post(
  "/generate",
  generateRevisionNotes
);

router.get(
  "/",
  getAllRevisionNotes
);

module.exports = router;