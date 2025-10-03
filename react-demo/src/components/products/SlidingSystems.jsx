import React from "react";
import { Card, Button, Row, Col, Image, ListGroup } from "react-bootstrap";
import klizni from "../../assets/klizni.jpg";

const SlidingSystems = () => {
  return (
    <Card className="shadow-lg border-0 rounded-4 p-3">
      <Row className="align-items-center g-4">
        {/* Leva strana - slika */}
        <Col md={6}>
          <Image
            src={klizni}
            alt="Uskocno-klizni sistem"
            fluid
            rounded
            className="shadow-sm"
          />
        </Col>

        {/* Desna strana - tekst */}
        <Col md={6}>
          <Card.Body>
            <Card.Title className="fs-3 fw-bold mb-3 text-primary">
              Uskocno-klizni sistemi (PSK)
            </Card.Title>
            <Card.Text className="text-muted">
              Klizno-otklopni sustavi omogućavaju kombinaciju praktičnosti
              kliznih vrata i odlične izolacije. Idealno rješenje za terase i
              balkone.
            </Card.Text>

            <Card.Text>
              <strong>MACO Move SK – sa sigurnošću veći komfor</strong>
              <br />
              Realizacija visokih kliznih elemenata do <b>200 kg</b> od PVC-a,
              drva ili aluminija, uz sigurnost i pouzdanu protuprovalnu zaštitu.
            </Card.Text>

            <h5 className="mt-4">Prednosti za korisnike:</h5>
            <ListGroup variant="flush" className="mb-3">
              <ListGroup.Item>
                <b>Komfor uz minimalno održavanje</b> – lagano i sigurno
                otvaranje i zatvaranje velikih vrata bez napora.
              </ListGroup.Item>
              <ListGroup.Item>
                <b>Postojana kvaliteta</b> – četkice za čišćenje održavaju
                kotačiće i produžuju vek trajanja.
              </ListGroup.Item>
              <ListGroup.Item>
                <b>Integrirana sigurnost</b> – dodatna protuprovalna zaštita i
                bezbrižno prozračivanje.
              </ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Col>
      </Row>
    </Card>
  );
};

export default SlidingSystems;

