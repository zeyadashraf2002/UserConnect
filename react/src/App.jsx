import { Container, Row, Col } from "react-bootstrap";
import UsersList from "./components/UsersList";
import AddUserForm from "./components/AddUserForm";
import CompaniesList from "./components/CompaniesList";
import AddCompanyForm from "./components/AddCompanyForm";

function App() {
  console.log("UsersList is:", UsersList);

  return (
    <Container className="my-4">
      <Row>
        <Col md={6}>
          <h3 className="mb-3">Users</h3>
          <AddUserForm />
          <UsersList />
        </Col>
        <Col md={6}>
          <h3 className="mb-3">Companies</h3>
          <AddCompanyForm />
          <CompaniesList />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
