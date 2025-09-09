import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import cors from "cors";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

//Global Middleware
app.use(cors(
  {
    origin: "http://localhost:5173",
    credentials: true,
  }
))
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);

// Example route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
app.listen(port, () => {
  connectDb();
  console.log(`Server running on http://localhost:${port}`);
});
