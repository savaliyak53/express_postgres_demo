import express from "express";
import http from "http";
import { connectDatabase } from "./models/index.js";
import routes from "./routes/index.js";
import config from "./config/clients/index.js";

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", routes);

// Root route
app.get("/", async (req, res) => {
  try {
    res.status(200).json({
      message: "Welcome to Node.js Express API with Sequelize and PostgreSQL",
      endpoints: {
        health: "/api/health",
        users: "/api/users",
        posts: "/api/posts",
        comments: "/api/comments",
      },
    });
  } catch (err) {
    console.log(err);
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  try {
    console.error("Error:", err);
    res.status(err.status || 500).json({
      success: false,
      message: err.message || "Internal server error",
      ...(nodeEnv === "development" && { stack: err.stack }),
    });
  } catch (err) {
    console.error("Server error", err);
  }
});

//Not found route
app.use((req, res, next) => {
  try {
    res.status(404).json({
      success: false,
      message: "Route not found",
    });
  } catch (err) {
    console.log("Not found routes", err);
  }
});

// Start server
const server = http.createServer(app);
const startServer = async () => {
  try {
    // Connect to database
    await connectDatabase();

    // Start listening
    server.listen(config.port, () => {
      console.log(`🚀 Server is running on http://localhost:${config.port}`);
      console.log(`📊 Environment: ${config.nodeEnv}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
