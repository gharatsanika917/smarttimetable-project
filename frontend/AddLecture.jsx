import React, { useState } from "react";

export default function AddLecture() {
  const [form, setForm] = useState({
    course: "FYBScIT",
    day: "Monday",
    time: "10:00-11:00",
    subject: "",
    teacher: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit() {
    fetch("http://localhost:5000/api/timetable/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(data => alert("Lecture Added"));
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Add Lecture</h2>

      <select name="course" onChange={handleChange}>
        <option>FYBScIT</option>
        <option>SYBScIT</option>
        <option>TYBScIT</option>
      </select>

      <select name="day" onChange={handleChange}>
        <option>Monday</option>
        <option>Tuesday</option>
        <option>Wednesday</option>
        <option>Thursday</option>
        <option>Friday</option>
      </select>

      <select name="time" onChange={handleChange}>
        <option>10:00-11:00</option>
        <option>11:00-12:00</option>
        <option>12:00-01:00</option>
        <option>01:00-02:00</option>
        <option>02:00-03:00</option>
      </select>

      <input
        name="subject"
        placeholder="Subject"
        onChange={handleChange}
      />

      <input
        name="teacher"
        placeholder="Teacher Name"
        onChange={handleChange}
      />

      <button onClick={submit}>Save</button>
    </div>
  );
}
