import { useEffect, useState } from "react";
import { doctorService } from "../services/api";

const initialForm = {
  name: "",
  department: "",
  availability: "",
};

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadDoctors = () => {
    doctorService.getAll()
      .then((response) => setDoctors(response.data))
      .catch(() => setError("Unable to load doctor information."));
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      await doctorService.create(form);
      setForm(initialForm);
      setSuccess("Doctor added successfully.");
      loadDoctors();
    } catch {
      setError("Unable to add doctor. Check backend connection.");
    }
  };

  const removeDoctor = async (id) => {
    if (!window.confirm("Remove this doctor?")) return;

    try {
      await doctorService.remove(id);
      loadDoctors();
    } catch {
      setError("Unable to remove doctor.");
    }
  };

  return (
    <section className="dashboard-page">
      <h1>Manage Doctors</h1>
      <p className="page-description">Add and manage hospital doctors.</p>

      <form className="dashboard-card management-form" onSubmit={handleSubmit}>
        <h2>Add Doctor</h2>

        <label>Doctor name</label>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <label>Department</label>
        <select
          value={form.department}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
          required
        >
          <option value="">Select department</option>
          <option>General Medicine</option>
          <option>Cardiology</option>
          <option>Paediatrics</option>
          <option>Orthopaedics</option>
        </select>

        <label>Availability</label>
        <input
          placeholder="Example: Monday - Friday, 9 AM - 1 PM"
          value={form.availability}
          onChange={(e) => setForm({ ...form, availability: e.target.value })}
          required
        />

        <button className="primary-button">Add Doctor</button>
      </form>

      {error && <div className="form-error">{error}</div>}
      {success && <div className="form-success">{success}</div>}

      <div className="dashboard-card">
        <h2>Doctor Records</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr><th>Name</th><th>Department</th><th>Availability</th><th>Action</th></tr>
            </thead>
            <tbody>
              {doctors.map((doctor) => (
                <tr key={doctor._id}>
                  <td>{doctor.name}</td>
                  <td>{doctor.department}</td>
                  <td>{doctor.availability}</td>
                  <td>
                    <button className="danger-button" onClick={() => removeDoctor(doctor._id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {!doctors.length && <tr><td colSpan="4">No doctors found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}