// ---------------------------------------------------------------
// config/db.js — connects the backend to MongoDB Atlas.
// ---------------------------------------------------------------

const mongoose = require("mongoose");

// This function returns a promise that resolves when connected,
// or rejects if the connection fails.
const connectDB = async () => {
  try {
    // Read the connection string from the .env file.
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error(
        "MONGO_URI is not defined in your .env file. " +
          "Please add your MongoDB Atlas connection string."
      );
    }

    // Connect to MongoDB Atlas.
    // Note: in Mongoose 8 (which this project uses), no extra options are
    // needed. The old `useNewUrlParser` / `useUnifiedTopology` options were
    // removed in Mongoose 6 — passing them does nothing.
    await mongoose.connect(uri);

    console.log("✅ MongoDB Atlas connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    throw error;
  }
};

module.exports = connectDB;
