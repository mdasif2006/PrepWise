const extractTextFromPDF = require("../services/pdfService");

const uploadSyllabus = async (req, res) => {
  try {
    const text = await extractTextFromPDF(req.file.path);

    res.json({
      message: "PDF Parsed Successfully",
      extractedText: text.substring(0, 2000)
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  uploadSyllabus,
};