import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../constants/api";
import "../../styles/patientsList.css";

const PatientsList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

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

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;

    try {
      await api.delete(`/api/patients/${id}`);
      setPatients(patients.filter((patient) => patient.id !== id));
    } catch (err) {
      alert("Failed to delete patient.");
    }
  };

  if (loading) return <p>Loading patients...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="patients-list-container">
      <h2>Patient List</h2>
      <Link to="/patients/add" className="add-patient-btn">
        Add Patient
      </Link>
      <ul className="patient-list">
        {patients.length > 0 ? (
          patients.map((patient) => (
            <li key={patient.id} className="patient-item">
              <strong>Name:</strong> {patient.firstName} {patient.lastName} <br />
              <strong>OIB:</strong> {patient.OIB} <br />
              <strong>Gender:</strong> {patient.gender} <br />

              <div className="patient-actions">
                <Link to={`/patients/${patient.id}`} className="patient-btn view-btn">
                  View Details
                </Link>

                <button onClick={() => navigate(`/patients/edit/${patient.id}`)} className="patient-btn edit-btn">
                  Edit
                </button>

                <button onClick={() => handleDelete(patient.id)} className="patient-btn delete-btn">
                  Delete
                </button>
              </div>
            </li>
          ))
        ) : (
          <p>No patients found</p>
        )}
      </ul>
    </div>
  );
};

export default PatientsList;
