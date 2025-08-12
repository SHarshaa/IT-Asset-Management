// src/pages/Assignments.js
import React, { useState } from "react";
import Navbar from "../components/Navbar";
 
export default function Assignments({ setAuth }) {
  const [assignments, setAssignments] = useState([
    { asset: "Laptop - Dell", employee: "John Doe", date: "2025-08-01" },
    { asset: "Monitor - HP", employee: "Jane Smith", date: "2025-08-05" }
  ]);
 
  const [asset, setAsset] = useState("");
  const [employee, setEmployee] = useState("");
 
  const handleAssign = () => {
    if (!asset || !employee) return alert("Please select both fields");
    setAssignments([...assignments, { asset, employee, date: new Date().toISOString().split("T")[0] }]);
    setAsset("");
    setEmployee("");
  };
 
  return (
    <div>
      <Navbar setAuth={setAuth} />
      <div className="container mt-5">
        <h2>Assignment Module</h2>
        
        <div className="card p-3 mb-4">
          <h5>Assign Asset</h5>
          <div className="row">
            <div className="col">
              <select className="form-select" value={asset} onChange={(e) => setAsset(e.target.value)}>
                <option value="">Select Asset</option>
                <option>Laptop - Dell</option>
                <option>Monitor - HP</option>
                <option>Printer - Canon</option>
              </select>
            </div>
            <div className="col">
              <select className="form-select" value={employee} onChange={(e) => setEmployee(e.target.value)}>
                <option value="">Select Employee</option>
                <option>John Doe</option>
                <option>Jane Smith</option>
                <option>Mike Johnson</option>
              </select>
            </div>
            <div className="col">
              <button className="btn btn-primary" onClick={handleAssign}>Assign</button>
            </div>
          </div>
        </div>
 
        <h5>Assignment History</h5>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Employee</th>
              <th>Date Assigned</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a, i) => (
              <tr key={i}>
                <td>{a.asset}</td>
                <td>{a.employee}</td>
                <td>{a.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
 