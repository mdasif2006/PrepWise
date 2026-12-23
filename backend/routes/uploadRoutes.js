const express = require("express");
const multer = require("multer");

const {
  uploadSyllabus,
} = require("../controllers/uploadController");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

router.post(
  "/syllabus",
  upload.single("file"),
  uploadSyllabus
);

module.exports = router;