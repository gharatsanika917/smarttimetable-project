import { useEffect, useState } from "react";

export default function Timetable() {
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/timetable/batch/FYBScIT");
        const data = await res.json();
        setTimetable(data);
      } catch (error) {
        console.error("Error fetching timetable:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Smart Timetable 📅</h1>
      <h2 style={{ textAlign: "center" }}>📅 Smart Timetable – FYBScIT</h2>

      {timetable.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>No timetable data found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{
            marginTop: "20px",
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "18px",
          }}
        >
          <thead style={{ backgroundColor: "#eee" }}>
            <tr>
              <th>Day</th>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Time</th>
              <th>Room</th>
              <th>Floor</th>
            </tr>
          </thead>

          <tbody>
            {timetable.map((item) => (
              <tr key={item._id}>
                <td>{item.day}</td>
                <td>{item.subject}</td>
                <td>{item.teacher}</td>
                <td>{item.time}</td>
                <td>{item.room}</td>
                <td>{item.floor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
