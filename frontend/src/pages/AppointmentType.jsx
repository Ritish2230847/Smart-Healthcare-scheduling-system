import React from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

function AppointmentType() {
  const navigate = useNavigate();

  const handleSelect = (type) => {
  if (type === "new") {
    navigate("/department"); // New Appointment -> DepartmentSelection
  } else {
    navigate(`/appointment-details/${type}`); // Followup flow
  }
};


  return (
    <div className="appointment-type-page">
      <h2>Select Appointment Type</h2>
      <p>Choose whether it’s a new or follow-up appointment</p>

      <div className="options">
        <div className="option" onClick={() => handleSelect("new")}>
          <span>New Appointment ➡</span>
          <p>(Don’t have UHID/Registration Number)</p>
        </div>

        <div className="option" onClick={() => handleSelect("followup")}>
          <span>Followup Appointment ➡</span>
          <p>(Have UHID/Registration Number)</p>
        </div>
      </div>
    </div>
  );
}

export default AppointmentType;
