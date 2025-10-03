import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const ContactPage = () => {
  return (
    <Container className="mt-5 mb-5">
      {/* Naslov */}
      <Row className="text-center mb-5">
        <Col>
          <h1 className="fw-bold">Kontaktirajte nas</h1>
          <p className="text-muted">
            Uvek smo tu da odgovorimo na vaša pitanja i ponudimo najbolje
            rešenje za vaš dom.
          </p>
        </Col>
      </Row>

      {/* Kontakt informacije */}
      <Row className="g-4 mb-5">
        <Col md={4}>
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body>
              <Card.Title>Email</Card.Title>
              <Card.Text>
                <a href="mailto:micaamiks@gmail.com">micaamiks@gmail.com</a>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body>
              <Card.Title>Telefon</Card.Title>
              <Card.Text>
                +381 61 564 1680
              </Card.Text>
              <Card.Text>
                +381 60 564 1680
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm border-0 text-center">
            <Card.Body>
              <Card.Title>Lokacija</Card.Title>
              <Card.Text>Užice, Srbija</Card.Text>
              <Card.Text>Vrela 7</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Google mapa */}
      <Row>
        <Col>
        {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4890.346821409698!2d19.8576187!3d43.835155799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47582bc69e28363d%3A0x5eacbe89964abbf4!2sMiks%20Stolarija%20-%20ALU%20PVC!5e1!3m2!1sen!2srs!4v1758739758671!5m2!1sen!2srs" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
          <div className="ratio ratio-16x9 shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4890.346821409698!2d19.8576187!3d43.835155799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47582bc69e28363d%3A0x5eacbe89964abbf4!2sMiks%20Stolarija%20-%20ALU%20PVC!5e1!3m2!1sen!2srs!4v1758739758671!5m2!1sen!2srs"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa lokacije"
            ></iframe>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactPage;
