import React from "react";
import { Link } from "react-router-dom";
import "../index.css";
const Home = () => {
  return (
    <div className="home">
      {/* Header */}
      <header className="header">
        <h1>Online Appointment and Scheduling System</h1>
        <nav>
          <a href="#">Home</a>
          <Link to="/book" className="btn">Book Appointment</Link>
          <Link to="/doctors">Doctors</Link> 
          <Link to="/contacts">contacts</Link> 

        </nav>
      </header>
      {/* Banner */}
      <section className="banner">
        <h2>Welcome to Appointment and Scheduling System</h2>
        <p>Book your doctor’s appointment online instantly</p>
        <p>Stay Home e-OPD</p>
    
        <div className="actions">
          <button>Book Appointment</button>
          <button>Book Teleconsultation</button>
          <button>Scan & Share</button>
          <button>e-OPD</button>
          <button>Payments</button>
          <button>Lab Reports</button>
          <button>Blood Availability</button>
        </div>
      </section>

      {/* Announcements */}
      <section className="announcements">
        <h2>Announcements</h2>
        <ul>
          <li>✅ Online booking available for all hospitals</li>
          <li>✅ COVID-19 vaccination slots updated daily</li>
          <li>✅ E-Hospital integration coming soon</li>
        </ul>
      </section>

      {/* Features */}
      <section className="features">
        <h1>Features of Online Registration System</h1>
        <p>
          Online Registration System (ORS) is a framework to link various
          hospitals across the country for online appointment system for getting
          consultation where counter based OPD registration and appointment
          system through Hospital Management Information System (HMIS) has been
          digitalized. The application has been hosted on the cloud services of
          NIC. Portal facilitates online appointments with various departments
          of different Hospitals using ABHA (Ayushman Bharat Health Account).
        </p>
        <div className="cards">
          <div className="card">
            <h3>Simple Appointment Process</h3>
            <p>
              For your first visit to hospital, registration and appointment
              with doctor is made simpler. All you have to do is verify yourself
              using ABHA, select Hospital and Department, select date of
              Appointment and receive SMS for Appointment.
            </p>
          </div>
          <div className="card">
            <h3>Hospital On Boarding</h3>
            <p>
              Hospitals can come on board this platform and provide their
              appointment slots for online booking by patients. The system
              facilitates Hospitals to easily manage their registration and
              appointment process and monitor the flow of patients.
            </p>
          </div>
          <div className="card">
            <h3>Dashboard Reports</h3>
            <p>
              Total number of Hospitals for which appointment can be taken
              through web along with their departments for which online
              appointment can be taken can be seen in reports. Detail reports
              showing information about New and Old patients taking appointment
              through this portal can be seen.
            </p>
          </div>
        </div>
      </section>

      {/* Hospitals Section */}
      <h1>Every Hospital has moved online, why stay behind?</h1>
     

      {/* Highlights */}
      <section className="highlights">
        <h2>Highlights</h2>
        <div className="stats">
          <div className="stat">
            <h3>1745</h3>
            <p>Number of Hospitals</p>
          </div>
          <div className="stat">
            <h3>3853</h3>
            <p>Appointments Today</p>
          </div>
          <div className="stat">
            <h3>12,061,458</h3>
            <p>Total Online Appointments</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Online Appointment and Scheduling System</p>
      </footer>
    </div>
  );
};

export default Home;
