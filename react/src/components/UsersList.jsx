import React from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { GET_USERS, DELETE_USER } from "../graphql.js";
import { Table, Button, Spinner, Card } from "react-bootstrap";

export default function UsersList() {
  const { data, loading, error } = useQuery(GET_USERS);
  const [deleteUser] = useMutation(DELETE_USER, {
    refetchQueries: [{ query: GET_USERS }],
  });

  if (loading) return <Spinner animation="border" className="d-block mx-auto" />;
  if (error) return <p className="text-warning text-center">An error occurred 😞</p>;

  return (
    <Card className="border-0 shadow my-3">
      <Card.Header className="bg-secondary text-white text-center fw-bold rounded-top">
        Users List
      </Card.Header>
      <Card.Body className="p-0">
        <Table striped bordered hover responsive className="mb-0">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Company</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.users.map((user) => (
              <tr key={user.id}>
                <td className="fw-medium">{user.firstName}</td>
                <td>{user.age}</td>
                <td>{user.company?.name || "Not Specified"}</td>
                <td>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => deleteUser({ variables: { id: user.id } })}
                    className="rounded-pill px-3"
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}