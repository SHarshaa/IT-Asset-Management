import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { Form, Button, Table } from "react-bootstrap";
 
export default function Maintenance({ setAuth }) {
  const [maintenanceLogs, setMaintenanceLogs] = useState([]);
  const [formData, setFormData] = useState({
    asset: "",
    description: "",
    date: "",
    dueDate: "",
  });
 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    setMaintenanceLogs([...maintenanceLogs, formData]);
    setFormData({ asset: "", description: "", date: "", dueDate: "" });
  };
 
  return (
    <div>
      <Navbar setAuth={setAuth} />
      <div className="container mt-4">
        <h2>Log Maintenance</h2>
        <Form onSubmit={handleSubmit} className="mb-4">
          <Form.Group className="mb-3">
            <Form.Label>Asset</Form.Label>
            <Form.Control
              type="text"
              name="asset"
              value={formData.asset}
              onChange={handleChange}
              placeholder="Enter asset name"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe maintenance"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Maintenance Date</Form.Label>
            <Form.Control
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Expected Due Date</Form.Label>
            <Form.Control
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Button variant="primary" type="submit">
            Log Maintenance
          </Button>
        </Form>
 
        <h3>Maintenance History</h3>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Asset</th>
              <th>Description</th>
              <th>Date</th>
              <th>Expected Due Date</th>
            </tr>
          </thead>
          <tbody>
            {maintenanceLogs.map((log, index) => (
              <tr key={index}>
                <td>{log.asset}</td>
                <td>{log.description}</td>
                <td>{log.date}</td>
                <td>{log.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
 