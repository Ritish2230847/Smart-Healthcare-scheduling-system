import React from "react";
import "../index.css";
import { Link } from "react-router-dom";


function BookAppointment() {
  const states = [
    
    "Andaman & Nicobar Islands",
    "Arunachal Pradesh",
    "Bihar",
    "Chhattisgarh",
    "Delhi",
    "Haryana",
    "Jammu and Kashmir",
    "Karnataka",
    "Ladakh",
    "Andhra Pradesh",
    "Assam",
    "Chandigarh",
    "Dadra & Nagar Haveli",
    "Gujarat",
    "Himachal Pradesh",
    "Jharkhand",
    "Kerala",
    "Lakshadweep",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Puducherry",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal"   
  ];

  

  return (
     <div className="appointment-page">
    <div className="appointment-container">
      {/* Left Panel */}
      <div className="steps">
        <h2>Need an appointment?</h2>
        <p>
          Follow the simple steps below and get your appointment fixed online!
        </p>
        <ul>
          <li>🟦 Select State/Hospital</li>
          <li>✅ Select Mode of Appointment</li>
          <li>✅ Select Appointment Type</li>
          <li>🟦 Select Department</li>
          <li>📅 Select Date of Appointment</li>
          <li>🔑 Register/Login</li>
          <li>📩 Get Confirmation SMS</li>
        </ul>
      </div> 

      {/* Right Panel */}
      <div className="state-list">
        <h3>STATE</h3>
          <p>Select your state to continue booking your appointment.</p>
        <ul>
          {states.map((state, index) => (
        <Link key={index} to={`/hospitals/${state}`} className="state-item">
            {state}
          </Link>
          ))}
        </ul>
      </div>
     
    </div>
      {/* Footer Section */}
      <footer className="footer">
        <div className="footer-content">
          <p>
            © 2025 QuickMediCare
            <br></br> 
            Designed & Developed for better healthcare access.
          </p>
          <div className="footer-links">
            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </footer>
    </div>
    
  );
}

export default BookAppointment;
