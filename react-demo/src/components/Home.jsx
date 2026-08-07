import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  DoorClosedFill,
  Grid3x3GapFill,
  ArrowLeftRight,
  CloudSunFill,
  BugFill,
} from "react-bootstrap-icons";
import "./Home.css"; // dodaćemo custom stil za background

const services = [
  {
    icon: <DoorClosedFill />,
    title: "PVC Stolarija",
    text: "Trajna i energetski efikasna rešenja koja se lako uklapaju u svaki prostor.",
  },
  {
    icon: <Grid3x3GapFill />,
    title: "Aluminijumska stolarija",
    text: "Moderan izgled, visoka otpornost i dug vek trajanja uz minimalno održavanje.",
  },
  {
    icon: <ArrowLeftRight />,
    title: "Uskočno-klizni otvori",
    text: "Praktična rešenja za maksimalnu uštedu prostora i moderan enterijer.",
  },
  {
    icon: <CloudSunFill />,
    title: "Roletne",
    text: "Zaštita od sunca i neželjenih pogleda, sa modernim dizajnom i funkcionalnošću.",
  },
  {
    icon: <BugFill />,
    title: "Komarnici",
    text: "Diskretna i efikasna zaštita od insekata uz potpunu prozračnost prostora.",
  },
];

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
          <Button as={Link} to="/work" variant="light" size="lg">
            Pogledajte naš rad
          </Button>
        </Container>
      </div>

      {/* Usluge */}
      <Container className="text-center mt-5 mb-5">
        <Row className="g-4 justify-content-center">
          {services.map((s) => (
            <Col md={4} key={s.title}>
              <Card as={Link} to="/work" className="home-service-card h-100 shadow-sm border-0">
                <Card.Body>
                  <div className="home-service-icon">{s.icon}</div>
                  <Card.Title>{s.title}</Card.Title>
                  <Card.Text>{s.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default Home;
