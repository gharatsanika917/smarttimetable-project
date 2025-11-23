
import Timetable from "../models/Timetable.js";

export const getByBatch = async (req, res) => {
  try {
    const batch = req.params.batch;
    const data = await Timetable.find({ batch });

    if (!data || data.length === 0) {
      return res.status(404).json({ message: "No timetable found" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
