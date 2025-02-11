import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../constants/api";
import "../../styles/addPatient.css";

const AddPatient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    OIB: "",
    dateOfBirth: "",
    gender: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await api.post("/api/patients", formData);
      navigate("/patients");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add patient.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-patient-container">
      <h2>Add New Patient</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit} className="add-patient-form">
        <input type="text" name="firstName" placeholder="First Name" required onChange={handleChange} />
        <input type="text" name="lastName" placeholder="Last Name" required onChange={handleChange} />
        <input type="text" name="OIB" placeholder="OIB" required onChange={handleChange} />
        <input type="date" name="dateOfBirth" required onChange={handleChange} />
        <select name="gender" required onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
          <option value="OTHER">Other</option>
        </select>
        <button type="submit" className="add-patient-btn" disabled={loading}>
          {loading ? "Adding..." : "Add Patient"}
        </button>
      </form>
    </div>
  );
};

export default AddPatient;
