// AppointmentBooking.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../index.css";

function AppointmentBooking() {
  const { state, hospital } = useParams(); // Get state & hospital from URL
  const navigate = useNavigate();

  return (
    <div className="appointment-booking-page">
      <h2>Appointment Booking</h2>
     

      {/* Consultation Mode */}
      <section className="consultation-mode">
        <h4>Select Consultation Mode</h4>
        <div className="options">
          <div
            className="option"
            onClick={() => navigate("/appointment-type")}
          >
            <span>🏥 Physical Consultation ➡</span>
            <p>( For physical consultation with doctors )</p>
          </div>

          <div
            className="option"
            onClick={() => navigate("/appointment-type")}
          >
            <span>💻 Teleconsultation ➡</span>
            <p>
              ( For online consultation with doctors from the safety of your
              home. Stay Home Stay Safe )
            </p>
          </div>
        </div>
      </section>

      {/* Existing Appointment */}
      <section className="existing-appointment">
        <h4>For Existing Appointment</h4>
        <div className="options">
          <div className="option">📅 View / Print Appointment Slip ➡</div>
          <div className="option">🗑 Cancel Appointment ➡</div>
        </div>
      </section>
    </div>
  );
}

export default AppointmentBooking;
