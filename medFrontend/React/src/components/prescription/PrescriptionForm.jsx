import React, { useState } from "react";
import api from "../../constants/api";
import "../../styles/prescriptionForm.css";

const PrescriptionForm = ({ examinationId, onClose, refreshPrescriptions }) => {
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    try {
      await api.post("/api/prescriptions", { description, examinationId });
      setDescription("");
      refreshPrescriptions();
      onClose();
    } catch (err) {
      setError("Failed to add prescription");
    }
  };

  return (
    <div className="prescription-modal">
      <div className="prescription-content">
        <h3>Add Prescription</h3>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter prescription description"
            required
          />
          <div className="buttons">
            <button type="submit">Add</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PrescriptionForm;
