const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/AuthRoutes");
const adminRoutes = require("./routes/AdminRoutes");
const courseRoutes = require("./routes/CourseRoutes");
const requireApprovedStudent = require("./middleware/StudentAuth");

const app = express();
const PORT = process.env.PORT || 5000;

// CORS security
const allowedOrigins = [
  "https://acadex-unn.vercel.app",
  "https://acadex-3ypsy7hkg-michael-ezea.vercel.app",
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
  }),
);

// Limit incoming JSON request size
app.use(express.json({ limit: "10kb" }));

// Backend home route
app.get("/", (req, res) => {
  res.send("ACADEX Backend is running!");
});

// Protected student test route
app.get("/api/student/test-access", requireApprovedStudent, (req, res) => {
  res.json({
    message: "Access granted! Your student account is approved.",
    student: req.student,
  });
});

// Student authentication routes
app.use("/api/auth", authRoutes);

// Protected administrator routes
app.use("/api/admin", adminRoutes);

// Protected course materials routes
app.use("/api/courses", courseRoutes);

// Export app for Vercel
module.exports = app;

// Start server locally only
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ACADEX server running on port ${PORT}`);
  });
}
