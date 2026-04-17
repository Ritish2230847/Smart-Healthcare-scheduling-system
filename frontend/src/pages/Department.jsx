// src/pages/DepartmentSelection.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

function DepartmentSelection() {
  const navigate = useNavigate();

 const departments = [
  "Neurology",
  "Neuro Surgery",
  "Nuclear Medicine",
  "Obstetrics and Gynaecology",
  "Ophthalmology",
  "Orthopaedics",
  "Otorhinolaryngology (ENT)",
  "Paediatric Cardiology",
  "Paediatric Neurology", 
  "Paediatrics",
  "Paediatric Surgery",
  "Physical Medicine",
  "Plastic Surgery",
  "Psychiatry",
  "Pulmonary Medicine",
  "Radio Diagnosis",
  "Radiotherapy",
  "Surgery",
  "Surgical Gastroenterology",
  "Surgical Oncology",
  "Urology"
];


  // go to doctor list for the selected department
  const handleSelect = (dept) => {
    navigate(`/calendar/${encodeURIComponent(dept)}`);
  };

  return (
    <div className="department-selection-page">
      <h2>Select Department / Specialty</h2>
      <p>Please choose the type of consultation you need</p>

      <div className="options">
        {departments.map((dept) => (
          <div
            key={dept}
            className="option"
            onClick={() => handleSelect(dept)}
          >
            <span>{dept} ➡</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DepartmentSelection;
