import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../constants/api";

const PatientDetails = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatientDetails();
  }, [id]);

  const fetchPatientDetails = async () => {
    try {
      const response = await api.get(`/api/patients/${id}?expand=true`);
      console.log(response.data)
      setPatient(response.data);
    } catch (err) {
      setError("Failed to fetch patient details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading patient details...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patient Details</h2>
      <p><strong>Name:</strong> {patient.firstName} {patient.lastName}</p>
      <p><strong>OIB:</strong> {patient.OIB}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      <p><strong>Date of Birth:</strong> {new Date(patient.dateOfBirth).toLocaleDateString()}</p>

      <h3>Examinations</h3>
      <ul>
        {patient.examinations.length > 0 ? (
          patient.examinations.map((exam) => (
            <li key={exam.id}>
              <strong>Type:</strong> {exam.examinationType.fullName} <br />
              <strong>Date:</strong> {new Date(exam.dateTime).toLocaleString()} <br />
              <strong>Doctor:</strong> {exam.doctor.firstName} {exam.doctor.lastName} <br />
            </li>
          ))
        ) : (
          <p>No examinations found.</p>
        )}
      </ul>
    </div>
  );
};

export default PatientDetails;
