import { useEffect, useState } from "react";
import api from "../../constants/api";
import "../../styles/examinationsList.css";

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

  const downloadCSV = () => {
    const csvHeaders = ["Examination Type", "Date & Time", "Doctor", "Patient", "OIB"];
    const csvRows = examinations.map(exam => [
      exam.examinationType.fullName,
      new Date(exam.dateTime).toLocaleString(),
      `${exam.doctor.firstName} ${exam.doctor.lastName}`,
      `${exam.patient.firstName} ${exam.patient.lastName}`,
      exam.patient.OIB
    ]);

    const csvContent = [
      csvHeaders.join(","),
      ...csvRows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "examinations.csv";
    link.click();
    URL.revokeObjectURL(url);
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
          <button onClick={downloadCSV} className="download-csv-btn">
            Download CSV
          </button>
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
