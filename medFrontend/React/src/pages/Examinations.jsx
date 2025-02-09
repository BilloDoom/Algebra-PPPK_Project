import { useState, useEffect } from "react";
import api from "../constants/api";

function ExaminationsPage() {
  const [examinations, setExaminations] = useState([]);
  const [newExamination, setNewExamination] = useState({
    examinationTypeId: "",
    dateTime: "",
    patientId: "",
    doctorId: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExaminations();
  }, []);

  const fetchExaminations = async () => {
    try {
      const response = await api.get("/api/examinations");
      setExaminations(response.data);
    } catch (err) {
      setError("Failed to fetch examinations");
    } finally {
      setLoading(false);
    }
  };

  const addExamination = async () => {
    try {
      await api.post("/api/examinations", newExamination);
      setNewExamination({ examinationTypeId: "", dateTime: "", patientId: "", doctorId: "" });
      fetchExaminations();
    } catch (err) {
      setError("Failed to add examination");
    }
  };

  const deleteExamination = async (id) => {
    try {
      await api.delete(`/api/examinations/${id}`);
      setExaminations(examinations.filter((exam) => exam.id !== id));
    } catch (err) {
      setError("Failed to delete examination");
    }
  };

  return (
    <div className="container">
      <h2>Examinations</h2>
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}

      <div>
        <h3>Add Examination</h3>
        <input
          type="number"
          placeholder="Examination Type ID"
          value={newExamination.examinationTypeId}
          onChange={(e) => setNewExamination({ ...newExamination, examinationTypeId: e.target.value })}
        />
        <input
          type="datetime-local"
          placeholder="Date"
          value={newExamination.dateTime}
          onChange={(e) => setNewExamination({ ...newExamination, dateTime: e.target.value })}
        />
        <input
          type="number"
          placeholder="Patient ID"
          value={newExamination.patientId}
          onChange={(e) => setNewExamination({ ...newExamination, patientId: e.target.value })}
        />
        <input
          type="number"
          placeholder="Doctor ID"
          value={newExamination.doctorId}
          onChange={(e) => setNewExamination({ ...newExamination, doctorId: e.target.value })}
        />
        <button onClick={addExamination}>Add Examination</button>
      </div>

      <h3>Examinations List</h3>
      <ul>
        {examinations.map((exam) => (
          <li key={exam.id}>
            {exam.examinationTypeId} - {exam.dateTime} - Patient {exam.patientId} - Doctor {exam.doctorId}
            <button onClick={() => deleteExamination(exam.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExaminationsPage;
