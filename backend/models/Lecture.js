import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema({
  course: String,
  day: String,
  time: String,
  subject: String,
  teacher: String
});

export default mongoose.model("Lecture", lectureSchema);
