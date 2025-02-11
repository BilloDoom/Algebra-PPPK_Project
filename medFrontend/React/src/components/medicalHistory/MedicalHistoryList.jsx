import { useEffect, useState } from "react";
import api from "../../constants/api";

function MedicalHistoryList() {
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedicalHistory();
  }, []);

  const fetchMedicalHistory = async () => {
    try {
      const response = await api.get("/api/medical-history?expand=true");
      setMedicalHistory(response.data);
    } catch (err) {
      setError("Failed to fetch medical history");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading medical history...</p>;
  if (error) return <p className="error">{error}</p>;

  const activeHistories = medicalHistory.filter((history) => !history.endDate);
  const endedHistories = medicalHistory.filter((history) => history.endDate);

  return (
    <div>
      <h2>Medical History</h2>

      <h3>Active Medical Histories</h3>
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>OIB</th>
            <th>Disease</th>
            <th>Start Date</th>
          </tr>
        </thead>
        <tbody>
          {activeHistories.length > 0 ? (
            activeHistories.map((history) => (
              <tr key={history.id}>
                <td>{history.patient.firstName} {history.patient.lastName}</td>
                <td>{history.patient.OIB}</td>
                <td>{history.disease.name}</td>
                <td>{new Date(history.startDate).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>No active medical histories.</td>
            </tr>
          )}
        </tbody>
      </table>

      <h3>Ended Medical Histories</h3>
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>OIB</th>
            <th>Disease</th>
            <th>Start Date</th>
            <th>End Date</th>
          </tr>
        </thead>
        <tbody>
          {endedHistories.length > 0 ? (
            endedHistories.map((history) => (
              <tr key={history.id}>
                <td>{history.patient.firstName} {history.patient.lastName}</td>
                <td>{history.patient.OIB}</td>
                <td>{history.disease.name}</td>
                <td>{new Date(history.startDate).toLocaleDateString()}</td>
                <td>{new Date(history.endDate).toLocaleDateString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>No ended medical histories.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MedicalHistoryList;
