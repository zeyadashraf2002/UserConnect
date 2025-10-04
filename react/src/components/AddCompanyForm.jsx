import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { ADD_COMPANY, GET_COMPANIES } from "../graphql.js";
import { Form, Button, Card } from "react-bootstrap";

export default function AddCompanyForm() {
  const [formValues, setFormValues] = useState({ name: "", slogan: "" });

  const [addCompany] = useMutation(ADD_COMPANY, {
    refetchQueries: [{ query: GET_COMPANIES }],
  });

  const handleChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCompany({ variables: { ...formValues } });
    setFormValues({ name: "", slogan: "" });
  };

  return (
    <Card className="shadow border-light my-3 p-4" style={{ backgroundColor: '#f8f9fa' }}>
      <Card.Header className="bg-primary text-white text-center fw-bold rounded-top">
        Add New Company
      </Card.Header>
      <Card.Body className="pt-4">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label className="fw-bold text-muted">Company Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter company name here..."
              value={formValues.name}
              onChange={(e) => handleChange("name", e.target.value)}
              required
              className="rounded-pill px-4"
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="fw-bold text-muted">Slogan</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter company slogan here..."
              value={formValues.slogan}
              onChange={(e) => handleChange("slogan", e.target.value)}
              required
              className="rounded-pill px-4"
            />
          </Form.Group>

          <div className="text-center">
            <Button type="submit" variant="primary" className="px-5 py-2 rounded-pill">
              Save Company
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}