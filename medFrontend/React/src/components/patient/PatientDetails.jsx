import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../constants/api";

const PatientDetails = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [diseases, setDiseases] = useState([]);
  const [newHistory, setNewHistory] = useState({
    diseaseId: "",
    startDate: "",
    endDate: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatientDetails();
    fetchMedicalHistory();
    fetchDiseases();
  }, [id]);

  const fetchPatientDetails = async () => {
    try {
      const response = await api.get(`/api/patients/${id}?expand=true`);
      setPatient(response.data);
    } catch (err) {
      setError("Failed to fetch patient details");
    } finally {
      setLoading(false);
    }
  };

  const fetchMedicalHistory = async () => {
    try {
      const response = await api.get(`/api/medical-history/patient/${id}`);
      setMedicalHistory(response.data);
    } catch (err) {
      setError("Failed to fetch medical history");
    }
  };

  const fetchDiseases = async () => {
    try {
      const response = await api.get("/api/diseases");
      setDiseases(response.data);
    } catch (err) {
      setError("Failed to fetch diseases");
    }
  };

  const addMedicalHistory = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/medical-history", { ...newHistory, patientId: id });
      setNewHistory({ diseaseId: "", startDate: "", endDate: "" });
      fetchMedicalHistory();
    } catch (err) {
      setError("Failed to add medical history");
    }
  };

  if (loading) return <p>Loading patient details...</p>;
  if (error) return <p>{error}</p>;

  const activeHistories = medicalHistory.filter((history) => !history.endDate);
  const endedHistories = medicalHistory.filter((history) => history.endDate);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patient Details</h2>
      <p><strong>Name:</strong> {patient.firstName} {patient.lastName}</p>
      <p><strong>OIB:</strong> {patient.OIB}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      <p><strong>Date of Birth:</strong> {new Date(patient.dateOfBirth).toLocaleDateString()}</p>

      <h3>Examinations</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Examination Type</th>
            <th>Date</th>
            <th>Doctor</th>
          </tr>
        </thead>
        <tbody>
          {patient.examinations.length > 0 ? (
            patient.examinations.map((exam) => (
              <tr key={exam.id}>
                <td>{exam.examinationType.fullName}</td>
                <td>{new Date(exam.dateTime).toLocaleString()}</td>
                <td>{exam.doctor.firstName} {exam.doctor.lastName}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3">No examinations found.</td></tr>
          )}
        </tbody>
      </table>

      <h3>Medical History</h3>
      <h4>Active Histories</h4>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Disease</th>
            <th>Start Date</th>
          </tr>
        </thead>
        <tbody>
          {activeHistories.length > 0 ? (
            activeHistories.map((history) => (
              <tr key={history.id}>
                <td>{history.disease.name}</td>
                <td>{new Date(history.startDate).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="2">No active medical histories.</td></tr>
          )}
        </tbody>
      </table>

      <h4>Ended Histories</h4>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Disease</th>
            <th>Start Date</th>
            <th>End Date</th>
          </tr>
        </thead>
        <tbody>
          {endedHistories.length > 0 ? (
            endedHistories.map((history) => (
              <tr key={history.id}>
                <td>{history.disease.name}</td>
                <td>{new Date(history.startDate).toLocaleDateString()}</td>
                <td>{new Date(history.endDate).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3">No ended medical histories.</td></tr>
          )}
        </tbody>
      </table>

      <h3>Add Medical History</h3>
      <form onSubmit={addMedicalHistory}>
        <label>Disease:</label>
        <select value={newHistory.diseaseId} onChange={(e) => setNewHistory({ ...newHistory, diseaseId: e.target.value })}>
          <option value="">Select Disease</option>
          {diseases.map((disease) => (
            <option key={disease.id} value={disease.id}>
              {disease.name}
            </option>
          ))}
        </select>

        <label>Start Date:</label>
        <input type="date" value={newHistory.startDate} onChange={(e) => setNewHistory({ ...newHistory, startDate: e.target.value })} />

        <label>End Date (optional):</label>
        <input type="date" value={newHistory.endDate} onChange={(e) => setNewHistory({ ...newHistory, endDate: e.target.value })} />

        <button type="submit">Add Medical History</button>
      </form>
    </div>
  );
};

export default PatientDetails;
