import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["admin", "teacher", "student"], default: "student" },
  department: String,
  semester: String
});
export default mongoose.model("User", userSchema);
