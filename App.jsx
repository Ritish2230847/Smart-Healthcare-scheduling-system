import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookAppointment from "./pages/BookAppointments";
import Hospitals from "./pages/Hospitals";
import AppointmentBooking from "./pages/AppointmentBooking";
import AppointmentType from "./pages/AppointmentType";
import DepartmentSelection from "./pages/Department";
import Calendar from "./pages/Calendar";
import Doctors from "./pages/Doctors";
import Contacts from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/book" element={<BookAppointment />} />
      <Route path="/hospitals/:state" element={<Hospitals />} />
      <Route path="/appointment-booking/:state/:hospital" element={<AppointmentBooking />} />
      <Route path="/appointment-type" element={<AppointmentType />} />
      <Route path="/department" element={<DepartmentSelection />} />
      <Route path="/calendar/:department" element={<Calendar />} />
      <Route path="/doctors" element={<Doctors />} /> 
      <Route path="/contacts" element={<Contacts />} />
      <Route path="/calendar" element={<Calendar />} />
    </Routes>
  );
}

export default App;
