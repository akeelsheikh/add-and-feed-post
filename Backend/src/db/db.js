const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB");
  } catch (error) {
    console.error("DB Connection Error:", error);
    process.exit(1); // exit app if DB fails
  }
}

module.exports = connectDB;