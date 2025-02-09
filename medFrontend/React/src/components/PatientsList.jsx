import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../constants/api";

const PatientsList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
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

  if (loading) return <p>Loading patients...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patient List</h2>
      <ul>
        {patients.length > 0 ? (
          patients.map((patient) => (
            <li key={patient.id} style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>
              <strong>Name:</strong> {patient.firstName} {patient.lastName} <br />
              <strong>OIB:</strong> {patient.OIB} <br />
              <strong>Gender:</strong> {patient.gender} <br />
              
              <Link to={`/patients/${patient.id}`} style={{ color: "blue", textDecoration: "underline" }}>
                View Details
              </Link>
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
