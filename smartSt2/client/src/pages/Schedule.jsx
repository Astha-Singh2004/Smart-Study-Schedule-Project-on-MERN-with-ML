import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaCalendarAlt } from "react-icons/fa";

const Schedule = () => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userEmail = localStorage.getItem("email");

  useEffect(() => {
    const fetchSchedules = async () => {
      if (!userEmail) {
        setError("User email not found. Please log in.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:5000/api/schedules?email=${encodeURIComponent(
            userEmail
          )}`
        );
        setSubjects(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("API Error:", err);
        setError("Failed to load schedules. Please check your server.");
      } finally {
        setLoading(false);
      }
    };

    fetchSchedules();
  }, [userEmail]);

  const nextStatus = (current) => {
    if (current === "Pending") return "Present";
    if (current === "Present") return "Absent";
    return "Pending";
  };

  const markAttendance = async (scheduleId, date, status) => {
    try {
      const res = await axios.patch(
        `http://localhost:5000/api/schedules/${scheduleId}/attendance`,
        { date, status },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data?.schedule?.attendance) {
        setSubjects((prev) =>
          prev.map((s) =>
            s._id === scheduleId
              ? { ...s, attendance: res.data.schedule.attendance }
              : s
          )
        );
      }
    } catch (err) {
      console.error("Failed to update attendance:", err);
      setError("Failed to sync attendance. Updated locally.");

      setSubjects((prev) =>
        prev.map((s) => {
          if (s._id === scheduleId) {
            const updatedAttendance = (s.attendance || []).map((day) =>
              new Date(day.date).toDateString() === new Date(date).toDateString()
                ? { ...day, status }
                : day
            );
            return { ...s, attendance: updatedAttendance };
          }
          return s;
        })
      );

      setTimeout(() => setError(null), 3000);
    }
  };

  const formatTime = (minutes) => {
    if (!minutes || isNaN(minutes)) return "N/A";
    return minutes >= 60
      ? `${(minutes / 60).toFixed(1)} hrs`
      : `${minutes} mins`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg font-semibold">Loading schedules...</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full flex justify-center items-center p-4 bg-black mt-10"
      style={{
        backgroundImage:
          "url('https://wallpapers.com/images/featured/high-resolution-blue-background-g09nt3i1k5w4dpc1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-blue-900 mb-6 flex items-center gap-2">
          <FaCalendarAlt /> Your Study Schedule
        </h1>

        {error && <p className="text-red-500 text-lg mb-4">{error}</p>}

        <div className="space-y-6">
          {subjects.map((sub, index) => (
            <div
              key={sub._id || `subject-${index}`}
              className="bg-blue-50 p-4 rounded-xl shadow hover:bg-blue-100 transition"
            >
              <h2 className="font-semibold text-blue-800 text-lg">{sub.name}</h2>
              <p className="text-sm text-gray-600">
                <strong>Schedule Dates:</strong> {formatDate(sub.startDate)} -{" "}
                {formatDate(sub.endDate)}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Estimated Study Time:</strong>{" "}
                {formatTime(sub.recommendedMinutes)}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Topics:</strong>{" "}
                {Array.isArray(sub.topics) && sub.topics.length
                  ? sub.topics.join(", ")
                  : "N/A"}
              </p>

              <div className="mt-2">
                <h3 className="font-medium">Attendance:</h3>
                <div className="flex flex-wrap gap-2 mt-1">
                  {sub.attendance && sub.attendance.length > 0 ? (
                    sub.attendance.map((day, dayIndex) => (
                      <button
                        key={day.date || `day-${dayIndex}`}
                        className={`px-2 py-1 rounded border transition-colors ${
                          day.status === "Present"
                            ? "bg-yellow-400 text-black hover:bg-yellow-500"
                            : day.status === "Absent"
                            ? "bg-red-400 text-white hover:bg-red-500"
                            : "bg-gray-200 hover:bg-gray-300"
                        }`}
                        onClick={() =>
                          markAttendance(
                            sub._id,
                            day.date,
                            nextStatus(day.status)
                          )
                        }
                      >
                        {formatDate(day.date)}
                      </button>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm">No attendance data</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
