import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";
import api from "../constants/api";
import "../styles/home.css";

const Home = () => {
  const [pendingData, setPendingData] = useState([]);
  const [completedData, setCompletedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMedicalHistory();
  }, []);

  const fetchMedicalHistory = async () => {
    try {
      const response = await api.get("/api/medical-history");
      const histories = response.data;

      const pending = histories.filter((history) => history.endDate === null);
      const completed = histories.filter((history) => history.endDate !== null);

      setPendingData([{ name: "Pending", count: pending.length }]);
      setCompletedData([{ name: "Completed", count: completed.length }]);
    } catch (err) {
      setError("Failed to load medical history data.");
    } finally {
      setLoading(false);
    }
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
            <h3>Sick patients</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pendingData}>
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
            <h3>Treated patients</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={completedData}>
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
