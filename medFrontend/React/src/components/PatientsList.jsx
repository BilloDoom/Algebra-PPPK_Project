import React, { useEffect, useState } from "react";
import api from "../constants/api";

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newPatient, setNewPatient] = useState({ firstName: "", lastName: "", OIB: "", dateOfBirth: "", gender: "Male" });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await api.get("/api/patients");
      setPatients(response.data);
    } catch (err) {
      setError("Failed to fetch patients");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    try {
      await api.post("/api/patients", newPatient);
      fetchPatients();
    } catch (err) {
      alert("Error creating patient");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/patients/${id}`);
      fetchPatients();
    } catch (err) {
      alert("Error deleting patient");
    }
  };

  if (loading) return <p>Loading patients...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>Patient List</h2>
      
      <div>
        <h3>Create Patient</h3>
        <input type="text" placeholder="First Name" value={newPatient.firstName} onChange={(e) => setNewPatient({ ...newPatient, firstName: e.target.value })} />
        <input type="text" placeholder="Last Name" value={newPatient.lastName} onChange={(e) => setNewPatient({ ...newPatient, lastName: e.target.value })} />
        <input type="text" placeholder="OIB" value={newPatient.OIB} onChange={(e) => setNewPatient({ ...newPatient, OIB: e.target.value })} />
        <input type="date" value={newPatient.dateOfBirth} onChange={(e) => setNewPatient({ ...newPatient, dateOfBirth: e.target.value })} />
        <select value={newPatient.gender} onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value })}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <button onClick={handleCreate}>Create</button>
      </div>
      
      <ul style={{ background: "#f9f9f9", boxShadow: "0px 0px 10px rgba(0,0,0,0.1)", borderRadius: "8px", padding: "20px" }}>
        {patients.length > 0 ? (
          patients.map((patient) => (
            <li key={patient.id} style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>
              <strong>Name:</strong> {patient.firstName} {patient.lastName} <br />
              <strong>OIB:</strong> {patient.OIB} <br />
              <strong>Date of Birth:</strong> {new Date(patient.dateOfBirth).toLocaleDateString()} <br />
              <strong>Gender:</strong> {patient.gender} <br />
              <strong>Medical History:</strong> {patient.medicalHistory.length} records <br />
              <strong>Examinations:</strong> {patient.examinations.length} records <br />
              <strong>Doctors:</strong> {patient.Doctor.length} assigned <br />
              <button onClick={() => handleDelete(patient.id)}>Delete</button>
            </li>
          ))
        ) : (
          <p>No patients found</p>
        )}
      </ul>
    </div>
  );
};

export default PatientList;
