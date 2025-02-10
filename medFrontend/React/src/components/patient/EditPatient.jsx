import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../constants/api";

const EditPatientForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    firstName: "",
    lastName: "",
    OIB: "",
    dateOfBirth: "",
    gender: "MALE",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatientDetails();
  }, []);

  const fetchPatientDetails = async () => {
    try {
      const response = await api.get(`/api/patients/${id}`);
      const patientData = response.data;

      setPatient({
        firstName: patientData.firstName,
        lastName: patientData.lastName,
        OIB: patientData.OIB,
        dateOfBirth: patientData.dateOfBirth.split("T")[0], // Format date
        gender: patientData.gender,
      });

    } catch (err) {
      setError("Failed to fetch patient details.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setPatient({ ...patient, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!patient.firstName || !patient.lastName || !patient.OIB || !patient.dateOfBirth || !patient.gender) {
      alert("All fields are required.");
      return;
    }

    try {
      await api.put(`/api/patients/${id}`, patient);
      alert("Patient updated successfully!");
      navigate("/patients");
    } catch (err) {
      alert("Failed to update patient.");
    }
  };

  if (loading) return <p>Loading patient data...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Patient</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <label>
          First Name:
          <input type="text" name="firstName" value={patient.firstName} onChange={handleChange} required />
        </label>

        <label>
          Last Name:
          <input type="text" name="lastName" value={patient.lastName} onChange={handleChange} required />
        </label>

        <label>
          OIB:
          <input type="text" name="OIB" value={patient.OIB} onChange={handleChange} required />
        </label>

        <label>
          Date of Birth:
          <input type="date" name="dateOfBirth" value={patient.dateOfBirth} onChange={handleChange} required />
        </label>

        <label>
          Gender:
          <select name="gender" value={patient.gender} onChange={handleChange} required>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
        </label>

        <button type="submit">Update Patient</button>
        <button type="button" onClick={() => navigate("/patients")} style={{ backgroundColor: "gray" }}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditPatientForm;
