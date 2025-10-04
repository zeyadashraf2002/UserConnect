import React from "react";
import { useQuery } from "@apollo/client/react";
import { GET_COMPANIES } from "../graphql.js";
import { Accordion, Spinner, Card } from "react-bootstrap";

export default function CompaniesList() {
  const { data, loading, error } = useQuery(GET_COMPANIES);

  if (loading) return <Spinner animation="border" className="d-block mx-auto" />;
  if (error) return <p className="text-warning text-center">An error occurred 😞</p>;

  return (
    <Card className="border-0 shadow my-3">
      <Card.Header className="bg-warning text-dark text-center fw-bold rounded-top">
        Companies List
      </Card.Header>
      <Card.Body className="p-0">
        <Accordion defaultActiveKey="0" className="p-3">
          {data.companies.map((company, index) => (
            <Accordion.Item eventKey={index.toString()} key={company.id} className="border-bottom mb-2">
              <Accordion.Header className="bg-light rounded-3 p-3">
                {company.name} — <small className="text-muted fst-italic">{company.slogan}</small>
              </Accordion.Header>
              <Accordion.Body className="p-3 bg-light rounded-3">
                <h6 className="text-primary">Users:</h6>
                <ul className="list-unstyled">
                  {company.users.length > 0 ? (
                    company.users.map((u) => (
                      <li key={u.id} className="mb-2 p-2 bg-white rounded shadow-sm">
                        {u.firstName} (ID: {u.id})
                      </li>
                    ))
                  ) : (
                    <p className="text-muted">No users</p>
                  )}
                </ul>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Card.Body>
    </Card>
  );
}