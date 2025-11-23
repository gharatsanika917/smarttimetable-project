import express from "express";
import Timetable from "../models/timetables.js";

const router = express.Router();

// GET timetable by batch
router.get("/batch/:batch", async (req, res) => {
  try {
    const batch = req.params.batch;
    const data = await Timetable.find({ batch });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
