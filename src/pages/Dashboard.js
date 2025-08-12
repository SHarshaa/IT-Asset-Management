import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
 
// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);
 
export default function Dashboard({ setAuth }) {
  const [stats] = useState({
    total_assets: 120,
    assigned: 90,
    unassigned: 25,
    maintenance_due: 5,
  });
 
  // Dummy maintenance status data
  const maintenanceData = {
    labels: ["Unresolved", "Resolved"],
    datasets: [
      {
        data: [stats.maintenance_due, stats.total_assets - stats.maintenance_due],
        backgroundColor: ["#dc3545", "#28a745"], // red, green
        hoverBackgroundColor: ["#c82333", "#218838"],
      },
    ],
  };
 
  return (
    <div>
      <Navbar setAuth={setAuth} />
      <div className="container mt-5">
        <h2 className="mb-4">Dashboard</h2>
        <div className="row">
          <div className="col-md-3">
            <div className="card text-white bg-primary mb-3">
              <div className="card-body">
                <h5 className="card-title">Total Assets</h5>
                <p className="card-text fs-4">{stats.total_assets}</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-white bg-success mb-3">
              <div className="card-body">
                <h5 className="card-title">Assigned</h5>
                <p className="card-text fs-4">{stats.assigned}</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-white bg-warning mb-3">
              <div className="card-body">
                <h5 className="card-title">Unassigned</h5>
                <p className="card-text fs-4">{stats.unassigned}</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-white bg-danger mb-3">
              <div className="card-body">
                <h5 className="card-title">Maintenance Due</h5>
                <p className="card-text fs-4">{stats.maintenance_due}</p>
              </div>
            </div>
          </div>
        </div>
 
        {/* Chart Section */}
        <div className="mt-5">
          <h4>Maintenance Status</h4>
          <div style={{ maxWidth: "400px", margin: "0 auto" }}>
            <Pie data={maintenanceData} />
          </div>
        </div>
      </div>
    </div>
  );
}
 