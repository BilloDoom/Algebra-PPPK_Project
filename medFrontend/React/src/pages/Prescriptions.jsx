import { useState, useEffect } from "react";
import api from "../constants/api";

function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [newPrescription, setNewPrescription] = useState({
    description: "",
    examinationId: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await api.get("/api/prescriptions");
      setPrescriptions(response.data);
    } catch (err) {
      setError("Failed to fetch prescriptions");
    } finally {
      setLoading(false);
    }
  };

  const addPrescription = async () => {
    try {
      await api.post("/api/prescriptions", newPrescription);
      setNewPrescription({ description: "", examinationId: "" });
      fetchPrescriptions();
    } catch (err) {
      setError("Failed to add prescription");
    }
  };

  const deletePrescription = async (id) => {
    try {
      await api.delete(`/api/prescriptions/${id}`);
      setPrescriptions(prescriptions.filter((pres) => pres.id !== id));
    } catch (err) {
      setError("Failed to delete prescription");
    }
  };

  return (
    <div className="container">
      <h2>Prescriptions</h2>
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}

      <div>
        <h3>Add Prescription</h3>
        <input
          type="text"
          placeholder="Description"
          value={newPrescription.description}
          onChange={(e) => setNewPrescription({ ...newPrescription, description: e.target.value })}
        />
        <input
          type="number"
          placeholder="Examination ID"
          value={newPrescription.examinationId}
          onChange={(e) => setNewPrescription({ ...newPrescription, examinationId: e.target.value })}
        />
        <button onClick={addPrescription}>Add Prescription</button>
      </div>

      <h3>Prescriptions List</h3>
      <ul>
        {prescriptions.map((pres) => (
          <li key={pres.id}>
            {pres.description} (Examination {pres.examinationId})
            <button onClick={() => deletePrescription(pres.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PrescriptionsPage;
