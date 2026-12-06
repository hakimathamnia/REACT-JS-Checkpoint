import React from 'react';
import { Navbar, Nav, Container, Row, Col, Card, Button } from 'react-bootstrap';

// Data used to build the 3 cards
const services = [
  {
    id: 1,
    title: 'ERP Business Central',
    text: 'Deployment, integration and support of Microsoft Dynamics 365 Business Central for growing companies.',
    variant: 'primary',
  },
  {
    id: 2,
    title: 'Document Management',
    text: 'Setting up Alfresco to store, organize and share company documents in a secure way.',
    variant: 'success',
  },
  {
    id: 3,
    title: 'Web & AI Solutions',
    text: 'Web development, e-learning platforms and AI agents that automate repetitive tasks.',
    variant: 'warning',
  },
];

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">Hakim Athamnia</Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar" />
            <Navbar.Collapse id="main-navbar">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#services">Services</Nav.Link>
                <Nav.Link href="https://github.com/hakimathamnia" target="_blank">
                  GitHub
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="py-5">
          {/* Heading */}
          <div id="home" className="text-center mb-5">
            <h1>Welcome to my first React App</h1>
            <p className="lead text-muted">
              Built with React and React-Bootstrap
            </p>
          </div>

          {/* Cards */}
          <Row id="services" className="g-4">
            {services.map((service) => (
              <Col key={service.id} xs={12} md={4}>
                <Card className="h-100 shadow-sm" border={service.variant}>
                  <Card.Header as="h5">{service.title}</Card.Header>
                  <Card.Body className="d-flex flex-column">
                    <Card.Text>{service.text}</Card.Text>
                    <Button variant={service.variant} className="mt-auto">
                      Learn more
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
