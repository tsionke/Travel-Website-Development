import React, { useState } from "react";
import axios from "axios";
import { Container, Form, Button, Card } from "react-bootstrap";
import BackButton from "../components/Common/BackButton";

const Booking = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    numberOfTravelers: 1,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/bookings", form);
      alert("✅ Booking submitted!");
      setForm({
        name: "",
        email: "",
        phone: "",
        destination: "",
        date: "",
        numberOfTravelers: 1,
      });
    } catch (err) {
      alert("❌ Failed to book. Try again.");
    }
  };

  return (
    <Container style={{ maxWidth: "650px", paddingTop: "60px", paddingBottom: "60px" }}>
      <BackButton />
      <Card className="shadow p-4">
        <h3 className="text-center mb-4">📅 Book Your Ethiopia Tour</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+251912345678"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Destination</Form.Label>
            <Form.Select
              name="destination"
              value={form.destination}
              onChange={handleChange}
              required
            >
              <option value="">-- Select a Destination --</option>
              <option>Lalibela</option>
              <option>Gondar</option>
              <option>Danakil Depression</option>
              <option>Simien Mountains</option>
              <option>Lake Tana</option>
              <option>Awash National Park</option>
              <option>Harar</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Number of Travelers</Form.Label>
            <Form.Control
              name="numberOfTravelers"
              type="number"
              min="1"
              value={form.numberOfTravelers}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            🚐 Book Now
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Booking;
