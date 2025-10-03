import React from "react";
import { Card, Row, Col, Button } from "react-bootstrap";
import alt77 from "../../assets/altermo.webp";
import akord from "../../assets/acordion.webp";
import ssi from "../../assets/ssi128.webp";
import alh from "../../assets/alh.webp";

const AluminumSystems = () => {
  return (
    <div>
      <h3 className="mb-3 text-primary fw-bold">Aluminijumski sistemi</h3>
      <p className="text-secondary mb-4">
        Naši aluminijumski sistemi kombinuju čvrstoću, trajnost i moderan dizajn.
        U ponudi imamo konstrukcije sa i bez termo prekida.
      </p>

      <Row xs={1} md={2} lg={2} className="g-4">
        {/* Primer jedne kartice */}
        {[
          {
            title: "AL Termo",
            img: alt77,
            desc: "Konstrukcija sa termo prekidom za vrhunsku izolaciju i stabilnost.",
            link: "https://www.proal.rs/ws/media-library/169ae1c739c640689d2d864fefc8d559/alt-77-karalog-24.pdf",
          },
          {
            title: "Akordion",
            img: akord,
            desc: "Fleksibilna aluminijumska konstrukcija pogodna za veće otvore.",
            link: "https://www.proal.rs/ws/media-library/9cd44ea6d44f4a51a5d03ad1f37dd102/kds-55-akordion-katalog.pdf",
          },
          {
            title: "SSi 128",
            img: ssi,
            desc: "Sistem sa termo prekidom idealan za energetski efikasne objekte.",
            link: "https://www.proal.rs/ws/media-library/ed76453302d9438ea698d985791d30d0/ssi-128-podizno-klizni.pdf",
          },
          {
            title: "AL Hladni",
            img: alh,
            desc: "Konstrukcija bez termo prekida za unutrašnje pregrade i objekte gde izolacija nije prioritet.",
            link: "https://www.proal.rs/ws/media-library/f780b8a25ade4702b203d7d84420df14/alh-62.pdf",
          },
        ].map((item, idx) => (
          <Col key={idx}>
            <Card className="h-100 border-0 shadow-lg rounded-4">
              <Card.Img
                variant="top"
                src={item.img}
                alt={item.title}
                style={{ height: "450px", objectFit: "contain" }}
              />
              <Card.Body>
                <Card.Title className="text-primary fw-bold">
                  {item.title}
                </Card.Title>
                <Card.Text className="text-secondary">{item.desc}</Card.Text>
                <Button
                  variant="outline-primary"
                  href={item.link}
                  target="_blank"
                >
                  📄 Preuzmi PDF
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default AluminumSystems;
