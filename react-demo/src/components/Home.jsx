import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import "./Home.css"; // dodaćemo custom stil za background

const Home = () => {
  return (
    <>
      {/* Hero sekcija sa pozadinom */}
      <div className="hero-section d-flex align-items-center text-center text-white">
        <Container>
          <h1 className="display-3 fw-bold">Kvalitetna stolarija za vaš dom</h1>
          <p className="lead mb-4">
            Sa vama od <span className="fw-bold">2007</span> — tradicija i
            kvalitet u svakoj izradi.
          </p>
          <Button variant="light" size="lg" href="/work">
            Pogledajte naš rad
          </Button>
        </Container>
      </div>

      {/* Usluge */}
      <Container className="text-center mt-5 mb-5">
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>PVC Stolarija</Card.Title>
                <Card.Text>
                  Trajna i energetski efikasna rešenja koja se lako uklapaju u
                  svaki prostor.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Aluminijumska stolarija</Card.Title>
                <Card.Text>
                  Moderan izgled, visoka otpornost i dug vek trajanja uz
                  minimalno održavanje.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Uskočno-klizni otvori</Card.Title>
                <Card.Text>
                  Praktična rešenja za maksimalnu uštedu prostora i moderan
                  enterijer.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="g-4 mt-3">
          <Col md={6}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Roletne</Card.Title>
                <Card.Text>
                  Zaštita od sunca i neželjenih pogleda, sa modernim dizajnom i
                  funkcionalnošću.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <Card.Title>Komarnici</Card.Title>
                <Card.Text>
                  Diskretna i efikasna zaštita od insekata uz potpunu
                  prozračnost prostora.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Home;
