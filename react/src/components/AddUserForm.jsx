import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { ADD_USER, GET_USERS, GET_COMPANIES } from "../graphql.js";
import { Form, Button, Card } from "react-bootstrap";

export default function AddUserForm() {
  const [form, setForm] = useState({ firstName: "", age: "", companyId: "" });
  const { data: companiesData } = useQuery(GET_COMPANIES);

  const [addUser] = useMutation(ADD_USER, {
    refetchQueries: [
      { query: GET_USERS },
      { query: GET_COMPANIES },
    ],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addUser({
      variables: {
        firstName: form.firstName,
        age: parseInt(form.age),
        companyId: form.companyId || null,
      },
    });
    setForm({ firstName: "", age: "", companyId: "" });
  };

  return (
    <Card className="border-0 shadow-sm my-4" style={{ backgroundColor: '#fff' }}>
      <Card.Header className="bg-info text-white text-center fw-bold rounded-top">
        Add New User
      </Card.Header>
      <Card.Body className="p-4">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold text-dark">First Name</Form.Label>
            <Form.Control
              type="text"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              required
              className="border-info rounded-3"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold text-dark">Age</Form.Label>
            <Form.Control
              type="number"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
              className="border-info rounded-3"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold text-dark">Company</Form.Label>
            <Form.Select
              value={form.companyId}
              onChange={(e) => setForm({ ...form, companyId: e.target.value })}
              className="border-info rounded-3"
            >
              <option value="">Select Company</option>
              {companiesData?.companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <div className="text-center">
            <Button type="submit" variant="info" className="px-4 py-2 rounded-3 fw-bold">
              Add User
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}