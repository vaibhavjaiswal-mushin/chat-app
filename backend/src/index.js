import express from "express";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { app, server } from "./lib/socket.js";
import path from "path";


dotenv.config();
const PORT = process.env.PORT || 5001;
const _dirname = path.dirname("");
const buildPath = path.join(_dirname, "../frontend/dist")
app.use(express.static(buildPath));

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "https://chat-app-five-ecru.vercel.app"],
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.get("/", (req, res) => {
  res.send("Welcome User");
});

server.listen(PORT, () => {
  console.log("server is running on port:", PORT);
  connectDB();
});
