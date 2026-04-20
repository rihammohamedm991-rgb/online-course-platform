const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/courses", require("./Routes/courseRoutes"));
app.use("/api/lessons", require("./Routes/lessonRoutes"));
app.use("/api/enrollments", require("./Routes/enrollmentRoutes"));
app.use("/api/comments", require("./Routes/commentRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));