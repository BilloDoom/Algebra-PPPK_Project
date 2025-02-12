import { useState, useEffect } from "react";
import api from "../constants/api";
import '../styles/diseases.css';

function DiseasesPage() {
  const [diseases, setDiseases] = useState([]);
  const [newDisease, setNewDisease] = useState("");
  const [editingDisease, setEditingDisease] = useState(null);
  const [updatedName, setUpdatedName] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch all diseases
  useEffect(() => {
    fetchDiseases();
  }, []);

  const fetchDiseases = async () => {
    try {
      const response = await api.get("/api/diseases");
      setDiseases(response.data);
    } catch (err) {
      setError("Failed to fetch diseases");
    } finally {
      setLoading(false);
    }
  };

  // Add a new disease
  const addDisease = async () => {
    if (!newDisease.trim()) return;

    try {
      await api.post("/api/diseases", { name: newDisease });
      setNewDisease("");
      fetchDiseases();
    } catch (err) {
      setError("Failed to add disease");
    }
  };

  // Update a disease
  const updateDisease = async (id) => {
    if (!updatedName.trim()) return;

    try {
      await api.put(`/api/diseases/${id}`, { name: updatedName });
      setEditingDisease(null);
      fetchDiseases();
    } catch (err) {
      setError("Failed to update disease");
    }
  };

  // Delete a disease
  const deleteDisease = async (id) => {
    try {
      await api.delete(`/api/diseases/${id}`);
      setDiseases(diseases.filter((disease) => disease.id !== id));
    } catch (err) {
      setError("Failed to delete disease");
    }
  };

  return (
    <div className="diseases-container">
      <h2>Diseases</h2>

      {error && <p className="error">{error}</p>}
      {loading ? <p className="loader">Loading...</p> : null}

      {/* Add Disease */}
      <div className="add-disease-form">
        <input
          type="text"
          className="disease-input"
          placeholder="New Disease Name"
          value={newDisease}
          onChange={(e) => setNewDisease(e.target.value)}
        />
        <button className="add-btn" onClick={addDisease}>Add</button>
      </div>

      {/* Disease Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {diseases.map((disease) => (
              <tr key={disease.id}>
                <td>
                  {editingDisease === disease.id ? (
                    <input
                      type="text"
                      className="disease-input"
                      value={updatedName}
                      onChange={(e) => setUpdatedName(e.target.value)}
                    />
                  ) : (
                    disease.name
                  )}
                </td>
                <td>
                  {editingDisease === disease.id ? (
                    <>
                      <button className="save-btn" onClick={() => updateDisease(disease.id)}>Save</button>
                      <button className="cancel-btn" onClick={() => setEditingDisease(null)}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button className="edit-btn" onClick={() => { setEditingDisease(disease.id); setUpdatedName(disease.name); }}>Edit</button>
                      <button className="delete-btn" onClick={() => deleteDisease(disease.id)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DiseasesPage;
