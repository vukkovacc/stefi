import React from 'react';

import { Container, Row, Col, Card, Image, Button } from "react-bootstrap";
import heroImg from "../assets/88mm.jpg"; 
import teamImg from "../assets/88mm.jpg";
import missionImg from "../assets/88mm.jpg";
import valuesImg from "../assets/88mm.jpg";
import video from "../assets/gostilje.mp4";

const AboutPage = () => {
  return (
    <>
      {/* Hero sekcija */}
      <div
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
        }}
      >
        <div className="bg-dark bg-opacity-50 p-4 rounded">
          <h1 className="display-4 fw-bold">O nama</h1>
          <p className="lead">
            Mi gradimo rešenja koja inspirišu i povezuju ljude.
          </p>
          <Button variant="light" size="lg">
            Kontaktiraj nas
          </Button>
        </div>
      </div>

      {/* Sekcija - O nama */}
      <Container className="py-5">
        <Row className="align-items-center g-4">
          <Col md={6}>
            <h2 className="fw-bold mb-3">Ko smo mi?</h2>
            <p>
              Naša kompanija je posvećena inovacijama i kvalitetu. 
              Sa dugogodišnjim iskustvom u industriji, 
              težimo da pružimo najbolja rešenja za naše klijente. 
              Naš tim kombinuje stručnost i kreativnost kako bi stvorio proizvode 
              koji ne samo da zadovoljavaju potrebe tržišta, 
              već i inspirišu zajednice širom sveta.
            </p>
            <p>
              Verujemo da su poverenje, transparentnost i predanost ključ uspeha.
            </p>
          </Col>
          <Col md={6} className="text-center">
            <video className="w-100" autoPlay loop muted>
                <source
                    src={video}
                    alt="Gostilje"
                    type="video/mp4"
                    allowFullScreen
                    className="shadow-lg fluid rounded"
                    width="200" 
                    height="400"
                />
            </video>
          </Col>
        </Row>
      </Container>

      {/* Sekcija - Naša misija i vrednosti */}
      <Container className="py-5">
        <h2 className="fw-bold text-center mb-4">Naša misija i vrednosti</h2>
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0 rounded-4 text-center p-3">
              <Card.Img
                variant="top"
                src={missionImg}
                className="rounded-3 mb-3"
              />
              <Card.Body>
                <Card.Title>Naša misija</Card.Title>
                <Card.Text>
                  Težimo da unapredimo živote kroz inovacije, 
                  kvalitetne proizvode i održiva rešenja.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0 rounded-4 text-center p-3">
              <Card.Img
                variant="top"
                src={valuesImg}
                className="rounded-3 mb-3"
              />
              <Card.Body>
                <Card.Title>Naše vrednosti</Card.Title>
                <Card.Text>
                  Integritet, poverenje i posvećenost klijentima su temelji
                  našeg rada.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0 rounded-4 text-center p-3">
              <Card.Img
                variant="top"
                src={teamImg}
                className="rounded-3 mb-3"
              />
              <Card.Body>
                <Card.Title>Naš tim</Card.Title>
                <Card.Text>
                  Naši ljudi su srce kompanije – posvećeni, kreativni i spremni
                  da grade budućnost.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer deo */}
      <div className="bg-dark text-white text-center py-4">
        <p className="mb-0">
          © {new Date().getFullYear()} Naša kompanija. Sva prava zadržana.
        </p>
      </div>
    </>
  );
};

export default AboutPage;
