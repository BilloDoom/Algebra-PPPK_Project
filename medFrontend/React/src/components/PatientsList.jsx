import { useQuery } from "@tanstack/react-query";
import api from "../constants/api";

const fetchPatients = async () => {
  const response = await api.fetch("/api/patients");
  if (!response.ok) throw new Error("Failed to fetch patients");
  return response.json();
};

function PatientsList() {
  const { data: patients, error, isLoading } = useQuery(["patients"], fetchPatients);

  if (isLoading) return <p>Loading patients...</p>;
  if (error) return <p>Error fetching patients: {error.message}</p>;

  return (
    <div className="patients-container">
      <h1>Patients</h1>
      <table className="patients-table">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>OIB</th>
            <th>Date of Birth</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.firstName}</td>
              <td>{patient.lastName}</td>
              <td>{patient.OIB}</td>
              <td>{new Date(patient.dateOfBirth).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientsList;
