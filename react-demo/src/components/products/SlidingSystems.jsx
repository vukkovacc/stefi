import React from "react";
import { Card, Row, Col, ListGroup, Badge } from "react-bootstrap";
import klizni from "../../assets/klizni.jpg";

const SlidingSystems = () => {
  return (
    <div>
      <h3 className="mb-3 text-primary fw-bold">Uskočno-klizni sistemi</h3>
      <p className="text-secondary mb-4">
        Klizna vrata i prozori za velike otvore – praktičnost kliznih sistema
        uz izolaciju kakvu očekujete od standardnih prozora.
      </p>

      <Card
        className="shadow-lg border-0 rounded-4 overflow-hidden mx-auto"
        style={{ maxWidth: "1100px" }}
      >
        <Row className="align-items-center g-0">
          {/* Leva strana - slika */}
          <Col md={6}>
            <div className="product-img-box product-img-box-lg">
              <img src={klizni} alt="Uskočno-klizni sistem" />
            </div>
          </Col>

          {/* Desna strana - tekst */}
          <Col md={6}>
            <Card.Body className="p-4">
              <Badge bg="primary" className="mb-2">
                MACO Move SK
              </Badge>
              <Card.Title className="fs-4 fw-bold mb-3 text-primary">
                Sa sigurnošću veći komfor
              </Card.Title>
              <Card.Text className="text-muted">
                Klizno-otklopni sistemi omogućavaju kombinaciju praktičnosti
                kliznih vrata i odlične izolacije. Idealno rešenje za terase i
                balkone.
              </Card.Text>

              <Card.Text>
                Realizacija visokih kliznih elemenata do <b>200 kg</b> od
                PVC-a, drveta ili aluminijuma, uz sigurnost i pouzdanu
                protivprovalnu zaštitu.
              </Card.Text>

              <h5 className="mt-4">Prednosti za korisnike:</h5>
              <ListGroup variant="flush" className="mb-3">
                <ListGroup.Item>
                  <b>Komfor uz minimalno održavanje</b> – lagano i sigurno
                  otvaranje i zatvaranje velikih vrata bez napora.
                </ListGroup.Item>
                <ListGroup.Item>
                  <b>Postojana kvaliteta</b> – četkice za čišćenje održavaju
                  točkiće i produžuju vek trajanja.
                </ListGroup.Item>
                <ListGroup.Item>
                  <b>Integrisana sigurnost</b> – dodatna protivprovalna
                  zaštita i bezbrižno provetravanje.
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default SlidingSystems;
