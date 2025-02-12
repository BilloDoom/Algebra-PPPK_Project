import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";
import api from "../constants/api";
import "../styles/home.css";

const Home = () => {
  const [sickPatientsData, setSickPatientsData] = useState([]);
  const [treatedPatientsData, setTreatedPatientsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMedicalHistory();
  }, []);

  const fetchMedicalHistory = async () => {
    try {
      const response = await api.get("/api/medical-history");
      const histories = response.data;

      const sickPatients = histories.filter((history) => history.endDate === null);
      const treatedPatients = histories.filter((history) => history.endDate !== null);

      // Process sick patients data by startDate
      const sickData = aggregateByDate(sickPatients, "startDate");
      setSickPatientsData(sickData);

      // Process treated patients data by endDate
      const treatedData = aggregateByDate(treatedPatients, "endDate");
      setTreatedPatientsData(treatedData);
    } catch (err) {
      setError("Failed to load medical history data.");
    } finally {
      setLoading(false);
    }
  };

  const aggregateByDate = (patients, dateKey) => {
    const data = {};

    patients.forEach((patient) => {
      const date = new Date(patient[dateKey]);
      const month = `${date.getMonth() + 1}-${date.getFullYear()}`;

      if (!data[month]) {
        data[month] = 0;
      }

      data[month] += 1;
    });

    // Convert data object to an array of objects for charting
    return Object.keys(data).map((month) => ({
      name: month,
      count: data[month],
    }));
  };

  return (
    <div className="dashboard-container">
      <h1>Medical System Dashboard</h1>
      <p>Manage patients, examinations, and prescriptions efficiently.</p>

      {error && <p className="error-message">{error}</p>}
      {loading ? (
        <p>Loading data...</p>
      ) : (
        <div className="charts-container">
          <div className="chart-box">
            <h3>Sick Patients Started Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sickPatientsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#FF5733" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-box">
            <h3>Treated Patients Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={treatedPatientsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#28A745" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
