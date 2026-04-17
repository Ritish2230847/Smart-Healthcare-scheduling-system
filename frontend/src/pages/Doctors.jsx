import React from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

const Doctors = () => {
  const navigate = useNavigate();

  const doctors = [
    { name: "Dr. Riya Sharma", specialization: "Cardiologist", hospital: "AIIMS, Delhi" },
    { name: "Dr. Arjun Mehta", specialization: "Dermatologist", hospital: "Fortis, Mohali" },
    { name: "Dr. Sneha Kapoor", specialization: "Neurologist", hospital: "Apollo, Chandigarh" },
    { name: "Dr. Karan Patel", specialization: "Orthopedic Surgeon", hospital: "Max Hospital, Delhi" },
   { name: "Dr. Aisha Verma", specialization: "Cardiologist", hospital: "Apollo Hospitals, Delhi" },
  { name: "Dr. Rohan Kapoor", specialization: "Orthopedic Surgeon", hospital: "Fortis Hospital, Chandigarh" },
  { name: "Dr. Meera Nair", specialization: "Dermatologist", hospital: "Max Super Speciality, Delhi" },
  { name: "Dr. Sanjay Patel", specialization: "Neurologist", hospital: "Narayana Health, Bengaluru" },
  { name: "Dr. Kavita Sharma", specialization: "Pediatrician", hospital: "AIIMS, Delhi" },
  { name: "Dr. Arjun Mehta", specialization: "ENT Specialist", hospital: "Medanta Hospital, Gurugram" },
  { name: "Dr. Priya Menon", specialization: "Gynecologist", hospital: "Cloudnine Hospitals, Mumbai" },
  { name: "Dr. Aniket Rao", specialization: "Psychiatrist", hospital: "Manipal Hospital, Pune" },
  { name: "Dr. Sneha Iyer", specialization: "Dentist", hospital: "Clove Dental, Hyderabad" },
  { name: "Dr. Rajeev Bansal", specialization: "General Physician", hospital: "Apollo Hospitals, Chennai" }
];

  const handleDoctorClick = (doctorName) => {
    navigate(`/appointment/${doctorName}`);
  };

  return (
    <div className="doctors-page">
      <h1>Our Best Doctors</h1>
      <p>Select a doctor to book an appointment</p>
      <div className="doctor-list">
        {doctors.map((doc, index) => (
          <div key={index} className="doctor-card" onClick={() => handleDoctorClick(doc.name)}>
            <h3>{doc.name}</h3>
            <p><b>Specialization:</b> {doc.specialization}</p>
            <p><b>Hospital:</b> {doc.hospital}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;
