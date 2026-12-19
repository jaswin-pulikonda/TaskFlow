// ---------------------------------------------------------------
// server.js — the entry point of the TaskFlow backend.
// It starts an Express web server, connects to MongoDB Atlas,
// and hands requests that start with /api/tasks to our routes.
// ---------------------------------------------------------------

// 1. Load environment variables (MONGO_URI, PORT) from the .env file.
//    This must run BEFORE we read process.env anywhere else.
require("dotenv").config();

// 2. Import the pieces we need.
const express = require("express"); // the web server framework
const cors = require("cors");       // allows requests from other origins (e.g. the React app)
const connectDB = require("./config/db"); // our MongoDB connection helper

// 3. Import the task routes.
const taskRoutes = require("./routes/taskRoutes");

// 4. Create the Express app.
const app = express();

// 5. Middleware: teach Express to understand JSON request bodies...
app.use(express.json());

//    ...and to allow cross-origin requests (the React dev server).
app.use(cors());

// 6. Routes: any request to /api/tasks... goes to taskRoutes.
app.use("/api/tasks", taskRoutes);

// 7. A health check route so you can see the server is alive
//    by visiting http://localhost:5000/ in a browser.
app.get("/", (req, res) => {
  res.json({ message: "TaskFlow API is running" });
});

// 8. Start the server only after the database is connected.
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`✅ Connected to MongoDB Atlas`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB:", err.message);
    // Exit with a failure code so you notice immediately.
    process.exit(1);
  });
