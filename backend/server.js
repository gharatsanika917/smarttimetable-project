import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import timetableRoutes from "./routes/timetableRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/timetable", timetableRoutes);

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
