require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Fail fast if required configuration is missing
const requiredEnv = ["DATABASE_URL", "JWT_SECRET"];
const missing = requiredEnv.filter((key) => !process.env[key]);
if (missing.length) {
  console.error(`Missing environment variables: ${missing.join(", ")}. Copy .env.example to .env and fill them in.`);
  process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded task images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose.connect(process.env.DATABASE_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on("error", (err) => console.error("Database connection error:", err));
db.once("open", () => console.log("DATABASE CONNECTED"));

const taskRouter = require("./routes/tasks");
const authRouter = require("./routes/authRoutes");
const { verifyToken } = require("./middleware/authMiddleware");

app.use("/api/auth", authRouter);
app.use("/api/tasks", verifyToken, taskRouter); // all task routes require a logged-in user

app.get("/", (req, res) => {
  res.send("Task Manager API is running...");
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server is listening at port ${PORT}`));
