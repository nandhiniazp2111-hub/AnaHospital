import { useEffect, useState } from "react";
import { appointmentService, doctorService } from "../services/api";

export default function AppointmentBooking() {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    doctorId: "",
    department: "",
    date: "",
    reason: "",
  });

  useEffect(() => {
    doctorService.getAll()
      .then((response) => setDoctors(response.data))
      .catch(() => setError("Doctor availability is not connected yet."));
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      await appointmentService.create(form);
      setSuccess("Appointment request submitted successfully.");
      setForm({ doctorId: "", department: "", date: "", reason: "" });
    } catch {
      setError("Appointment could not be submitted. Please try again later.");
    }
  };

  return (
    <section className="auth-section">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Book an Appointment</h1>
        <p>Select a department and preferred appointment date.</p>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}

        <label>Department</label>
        <select
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        >
          <option value="">Select department</option>
          <option>General Medicine</option>
          <option>Cardiology</option>
          <option>Paediatrics</option>
          <option>Orthopaedics</option>
        </select>

        <label>Doctor</label>
        <select
          name="doctorId"
          value={form.doctorId}
          onChange={handleChange}
          required
        >
          <option value="">Select doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor._id} value={doctor._id}>
              {doctor.name} - {doctor.department}
            </option>
          ))}
        </select>

        <label>Preferred date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          min={new Date().toISOString().slice(0, 10)}
          required
        />

        <label>Reason for visit</label>
        <textarea
          name="reason"
          value={form.reason}
          onChange={handleChange}
          rows="3"
          maxLength="500"
          placeholder="Briefly describe the reason for your visit"
          required
        />

        <button className="primary-button auth-submit">
          Submit Appointment
        </button>
      </form>
    </section>
  );
}