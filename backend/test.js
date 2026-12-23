require("dotenv").config();
const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    process.exit();
  })
  .catch((err) => {
    console.error("MongoDB Error:", err);
    process.exit();
  });