import { useState, useEffect } from "react";
import api from "../../constants/api";

function AssignMedicalHistoryForm() {
  const [patients, setPatients] = useState([]);
  const [diseases, setDiseases] = useState([]);
  const [formData, setFormData] = useState({
    patientId: "",
    diseaseId: "",
    startDate: "",
    endDate: "",
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatients();
    fetchDiseases();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await api.get("/api/patients");
      setPatients(response.data);
    } catch (err) {
      setError("Failed to fetch patients");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/medical-history", formData);
      setFormData({ patientId: "", diseaseId: "", startDate: "", endDate: "" });
    } catch (err) {
      setError("Failed to assign medical history.");
    }
  };

  return (
    <div>
      <h2>Assign Medical History</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Patient:</label>
        <select value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}>
          <option value="">Select Patient</option>
          {patients.map((patient) => (
            <option key={patient.id} value={patient.id}>
              {patient.firstName} {patient.lastName} (OIB: {patient.OIB})
            </option>
          ))}
        </select>

        <label>Disease:</label>
        <select value={formData.diseaseId} onChange={(e) => setFormData({ ...formData, diseaseId: e.target.value })}>
          <option value="">Select Disease</option>
          {diseases.map((disease) => (
            <option key={disease.id} value={disease.id}>
              {disease.name}
            </option>
          ))}
        </select>

        <label>Start Date:</label>
        <input type="date" value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} />

        <label>End Date (optional):</label>
        <input type="date" value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} />

        <button type="submit">Assign Medical History</button>
      </form>
    </div>
  );
}

export default AssignMedicalHistoryForm;
