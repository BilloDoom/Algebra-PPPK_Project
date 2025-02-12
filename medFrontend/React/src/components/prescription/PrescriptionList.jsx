import React, { useEffect, useState } from "react";
import api from "../../constants/api";
import "../../styles/prescriptionList.css";

const PrescriptionList = ({ examinationId }) => {
    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPrescriptions();
    }, [examinationId]);

    const fetchPrescriptions = async () => {
        try {
            const response = await api.get(`/api/prescriptions/examination/${examinationId}`);
            setPrescriptions(response.data);
        } catch (err) {
            setError("No prescriptions found for this examination");
        } finally {
            setLoading(false);
        }
    };

    const handleRemovePrescription = async (prescriptionId) => {
        try {
            await api.delete(`/api/prescriptions/${prescriptionId}`); // Assuming you have the delete endpoint setup
            setPrescriptions(prevPrescriptions =>
                prevPrescriptions.filter(prescription => prescription.id !== prescriptionId)
            );
        } catch (err) {
            setError("Failed to remove prescription");
        }
    };

    return (
        <tr className="prescription-row">
            <td colSpan="4">
                {loading ? (
                    <p>Loading...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <ul className="prescription-list">
                        {prescriptions.length > 0 ? (
                            prescriptions.map((prescription) => (
                                <li key={prescription.id}>
                                    {prescription.description}
                                    <button
                                        className="remove-button"
                                        onClick={() => handleRemovePrescription(prescription.id)}
                                    >
                                        Remove
                                    </button>
                                </li>
                            ))
                        ) : (
                            <p>No prescriptions found.</p>
                        )}
                    </ul>
                )}
            </td>
        </tr>
    );
};

export default PrescriptionList;
