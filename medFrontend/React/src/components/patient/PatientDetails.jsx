import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../constants/api";
import "../../styles/patientDetails.css";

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

  const deleteExamination = async (examId) => {
    if (!window.confirm("Are you sure you want to delete this examination?")) return;

    try {
      await api.delete(`/api/examinations/${examId}`);
      fetchPatientDetails();
    } catch (err) {
      setError("Failed to delete examination");
    }
  };

  const deleteMedicalHistory = async (historyId) => {
    if (!window.confirm("Are you sure you want to delete this medical history?")) return;

    try {
      await api.delete(`/api/medical-history/${historyId}`);
      fetchMedicalHistory();
    } catch (err) {
      setError("Failed to delete medical history");
    }
  };

  if (loading) return <p>Loading patient details...</p>;
  if (error) return <p>{error}</p>;

  const activeHistories = medicalHistory.filter((history) => !history.endDate);
  const endedHistories = medicalHistory.filter((history) => history.endDate);

  return (
    <div className="patient-details-container">
      <h2>Patient Details</h2>
      <div className="patient-info">
        <p><strong>Name:</strong> {patient.firstName} {patient.lastName}</p>
        <p><strong>OIB:</strong> {patient.OIB}</p>
        <p><strong>Gender:</strong> {patient.gender}</p>
        <p><strong>Date of Birth:</strong> {new Date(patient.dateOfBirth).toLocaleDateString()}</p>
      </div>

      <h3>Examinations</h3>
      <table className="patient-table">
        <thead>
          <tr>
            <th>Examination Type</th>
            <th>Date</th>
            <th>Doctor</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patient.examinations.length > 0 ? (
            patient.examinations.map((exam) => (
              <tr key={exam.id}>
                <td>{exam.examinationType.fullName}</td>
                <td>{new Date(exam.dateTime).toLocaleString()}</td>
                <td>{exam.doctor.firstName} {exam.doctor.lastName}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteExamination(exam.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="4">No examinations found.</td></tr>
          )}
        </tbody>
      </table>

      <h3>Medical History</h3>
      <h4>Active Histories</h4>
      <table className="patient-table">
        <thead>
          <tr>
            <th>Disease</th>
            <th>Start Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {activeHistories.length > 0 ? (
            activeHistories.map((history) => (
              <tr key={history.id}>
                <td>{history.disease.name}</td>
                <td>{new Date(history.startDate).toLocaleDateString()}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteMedicalHistory(history.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="3">No active medical histories.</td></tr>
          )}
        </tbody>
      </table>

      <h4>Ended Histories</h4>
      <table className="patient-table">
        <thead>
          <tr>
            <th>Disease</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {endedHistories.length > 0 ? (
            endedHistories.map((history) => (
              <tr key={history.id}>
                <td>{history.disease.name}</td>
                <td>{new Date(history.startDate).toLocaleDateString()}</td>
                <td>{new Date(history.endDate).toLocaleDateString()}</td>
                <td>
                  <button className="delete-btn" onClick={() => deleteMedicalHistory(history.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="4">No ended medical histories.</td></tr>
          )}
        </tbody>
      </table>

      <h3>Add Medical History</h3>
      <form className="medical-history-form" onSubmit={addMedicalHistory}>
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

        <button type="submit">Add Medical History</button>
      </form>
    </div>
  );
};

export default PatientDetails;
