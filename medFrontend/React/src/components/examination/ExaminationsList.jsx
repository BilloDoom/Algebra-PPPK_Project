import { useEffect, useState } from "react";
import api from "../../constants/api";
import "../../styles/examinationsList.css"; // Import the new CSS

function ExaminationsList() {
  const [examinations, setExaminations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExaminations();
  }, []);

  const fetchExaminations = async () => {
    try {
      const response = await api.get("/api/examinations?expand=true");
      setExaminations(response.data);
    } catch (err) {
      setError("Failed to fetch examinations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h3>Examinations List</h3>

      {loading ? (
        <div className="loader"></div>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Examination Type</th>
                <th>Date & Time</th>
                <th>Doctor</th>
                <th>Patient</th>
                <th>OIB</th>
              </tr>
            </thead>
            <tbody>
              {examinations.length > 0 ? (
                examinations.map((exam) => (
                  <tr key={exam.id}>
                    <td>{exam.examinationType.fullName}</td>
                    <td>{new Date(exam.dateTime).toLocaleString()}</td>
                    <td>{exam.doctor.firstName} {exam.doctor.lastName}</td>
                    <td>{exam.patient.firstName} {exam.patient.lastName}</td>
                    <td>{exam.patient.OIB}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>No examinations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ExaminationsList;
