const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const cors = require("cors");
const chatRoutes = require("./routes/chat.routes");
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/health", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
