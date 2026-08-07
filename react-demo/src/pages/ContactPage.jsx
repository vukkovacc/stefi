import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { EnvelopeFill, TelephoneFill, GeoAltFill } from "react-bootstrap-icons";
import heroImg from "../assets/klizni.jpg";
import "./ContactPage.css";

const ContactPage = () => {
  return (
    <div className="contact-page">
      {/* Hero */}
      <div
        className="contact-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <Container className="text-center">
          <div className="eyebrow">MIKS – AL i PVC stolarija</div>
          <h1 className="display-4 fw-bold mb-0">Kontakt</h1>
          <div className="contact-hero-accent" />
          <p className="lead mx-auto mb-0" style={{ maxWidth: "560px" }}>
            Javite nam se za konsultaciju, merenje na terenu ili ponudu po meri.
          </p>
        </Container>
      </div>

      {/* Info kartice */}
      <Container className="py-5">
        <Row className="g-4">
          <Col md={4}>
            <Card className="contact-card shadow-sm">
              <div className="icon-wrap">
                <TelephoneFill />
              </div>
              <h5>Telefon</h5>
              <div className="contact-line">
                <a href="tel:+381615641680">+381 61 564 1680</a>
              </div>
              <div className="contact-line">
                <a href="tel:+381605641680">+381 60 564 1680</a>
              </div>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="contact-card shadow-sm">
              <div className="icon-wrap">
                <EnvelopeFill />
              </div>
              <h5>Email</h5>
              <div className="contact-line">
                <a href="mailto:micaamiks@gmail.com">micaamiks@gmail.com</a>
              </div>
              <div className="contact-line text-muted small mt-2">
                Odgovaramo obično u toku istog dana.
              </div>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="contact-card shadow-sm">
              <div className="icon-wrap">
                <GeoAltFill />
              </div>
              <h5>Lokacija</h5>
              <div className="contact-line">Vrela 7</div>
              <div className="contact-line">31000 Užice, Srbija</div>
              <div className="contact-line text-muted small mt-2">
                Poseta uz najavu telefonom.
              </div>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Mapa */}
      <Container className="pb-5">
        <div className="contact-map-wrap ratio ratio-21x9">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4890.346821409698!2d19.8576187!3d43.835155799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47582bc69e28363d%3A0x5eacbe89964abbf4!2sMiks%20Stolarija%20-%20ALU%20PVC!5e1!3m2!1sen!2srs!4v1758739758671!5m2!1sen!2srs"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa lokacije MIKS Stolarija - Užice, Vrela 7"
            allowFullScreen
          />
        </div>
      </Container>
    </div>
  );
};

export default ContactPage;
