import React, { useEffect, useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const timeslots = [
  "10:00-11:00",
  "11:00-12:00",
  "12:00-01:00",
  "01:00-02:00",
  "02:00-03:00"
];

export default function TimetablePage() {
  const [course, setCourse] = useState("FYBScIT");
  const [timetable, setTimetable] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/timetable/${course}`)
      .then(res => res.json())
      .then(data => setTimetable(data.timetable));
  }, [course]);

  return (
    <div style={{ padding: 20 }}>
      <h1>Smart Timetable – {course}</h1>

      <select value={course} onChange={(e) => setCourse(e.target.value)}>
        <option value="FYBScIT">FYBScIT</option>
        <option value="SYBScIT">SYBScIT</option>
        <option value="TYBScIT">TYBScIT</option>
      </select>

      <br /><br />

      {timetable && (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Time</th>
              {days.map(day => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {timeslots.map(time => (
              <tr key={time}>
                <td><b>{time}</b></td>

                {days.map(day => {
                  const lec = timetable[day].find(l => l.time === time);

                  return (
                    <td key={day + time}>
                      {lec ? (
                        <>
                          <div><b>{lec.subject}</b></div>
                          <div style={{ color: "gray" }}>
                            ({lec.teacher})
                          </div>
                        </>
                      ) : "-"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
