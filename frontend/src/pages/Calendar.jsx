import React, { useState, useEffect } from "react";
import "../index.css";

const Calendar = () => {
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    city: "",
    state: "",
    aadhar: "",
    reason: "",
  });

  const startMonth = 10; // November 2025 (0-indexed)
  const startYear = 2025;
  const totalMonths = 12 + 10; // 1 year + 10 months

  // Simulate AI Loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const getMonthName = (monthIndex) =>
    new Date(2025, monthIndex).toLocaleString("default", { month: "long" });

  const generateCalendar = (month, year) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];

    for (let i = 0; i < firstDay; i++) days.push(null);

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayOfWeek = date.getDay();

      const isHoliday = dayOfWeek === 0 || day === 26;
      const isBooked = day % 5 === 0;
      const isAvailable = !isHoliday && !isBooked;

      days.push({ day, isHoliday, isBooked, isAvailable });
    }
    return days;
  };

  const handleDateClick = (day, month, year) => {
    if (day.isBooked || day.isHoliday) return;
    const selected = `${day.day}-${getMonthName(month)}-${year}`;
    setSelectedDate(selected);
    setShowForm(true);
  };

  // ✅ Prevent Reload + Send to Backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/department", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, date: selectedDate }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Appointment confirmed successfully!");
        setShowForm(false);
        setFormData({
          fullName: "",
          email: "",
          contact: "",
          city: "",
          state: "",
          aadhar: "",
          reason: "",
        });
      } else {
        alert("❌ " + data.message);
      }
    } catch (err) {
      console.error("Error submitting appointment:", err);
      alert("⚠️ Something went wrong. Try again!");
    }
  };

  if (loading) {
    return (
      <div className="ai-loader">
        <div className="loader-spinner"></div>
        <p>🤖 AI is generating your appointment calendar...</p>
      </div>
    );
  }

  return (
    <div className="calendar-container">
      <div className="legend">
        <h3>AI Appointment Scheduling</h3>
        <br />
        <span>🟢 Available</span> | <span>🔴 Booked</span> |{" "}
        <span>🟡 Holiday</span>
      </div>

      <div className="scrollable-calendar">
        {Array.from({ length: totalMonths }).map((_, i) => {
          const month = (startMonth + i) % 12;
          const year = startYear + Math.floor((startMonth + i) / 12);
          const days = generateCalendar(month, year);

          return (
            <div key={i} className="month-box">
              <h3>
                {getMonthName(month)} {year}
              </h3>
              <div className="day-names">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="day-name">
                    {d}
                  </div>
                ))}
              </div>
              <div className="calendar-grid">
                {days.map((day, idx) =>
                  day ? (
                    <div
                      key={idx}
                      className={`day ${
                        day.isHoliday
                          ? "holiday"
                          : day.isBooked
                          ? "booked"
                          : "available"
                      }`}
                      onClick={() => handleDateClick(day, month, year)}
                    >
                      {day.day}
                    </div>
                  ) : (
                    <div key={idx} className="empty"></div>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Appointment Form */}
      {showForm && (
        <div className="form-overlay">
          <div className="form-box">
            <h2>Confirm Appointment</h2>
            <p>
              Selected Date: <strong>{selectedDate}</strong>
            </p>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Full Name"
                required
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
              <input
                type="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Contact No."
                required
                value={formData.contact}
                onChange={(e) =>
                  setFormData({ ...formData, contact: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="City"
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="State"
                required
                value={formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Aadhar No."
                required
                value={formData.aadhar}
                onChange={(e) =>
                  setFormData({ ...formData, aadhar: e.target.value })
                }
              />
              <textarea
                placeholder="Reason for Appointment"
                rows="3"
                value={formData.reason}
                onChange={(e) =>
                  setFormData({ ...formData, reason: e.target.value })
                }
              ></textarea>

              <div className="buttons">
                <button type="submit">Confirm</button>
                <button type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
