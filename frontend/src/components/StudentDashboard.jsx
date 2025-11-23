import React, { useEffect, useState } from "react";
import axios from "axios";

const StudentDashboard = () => {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/timetable/batch/FYBScIT")
      .then((response) => {
        setTimetable(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching timetable:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading timetable...</p>;

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>📅 Smart Timetable – FYBScIT</h1>

      {timetable.length === 0 ? (
        <p>No timetable data found.</p>
      ) : (
        <table className="mx-auto border border-gray-400 text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Subject</th>
              <th className="p-2 border">Time</th>
              <th className="p-2 border">Room</th>
              <th className="p-2 border">Floor</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((item, index) => (
              <tr key={index}>
                <td className="p-2 border">{item.subject}</td>
                <td className="p-2 border">{item.time}</td>
                <td className="p-2 border">{item.room}</td>
                <td className="p-2 border">{item.floor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentDashboard;
