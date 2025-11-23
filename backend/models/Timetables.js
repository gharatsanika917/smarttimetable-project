import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema({
  batch: String,
  day: String,
  subject: String,
  teacher: String,
  time: String,
  room: String,
  floor: String
});

export default mongoose.model("Timetable", timetableSchema, "timetables");
