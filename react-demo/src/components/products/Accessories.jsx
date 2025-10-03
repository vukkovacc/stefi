import React from "react";
import { Row, Col, Card, Image } from "react-bootstrap";

// slike komarnici
import roloKomarnik from "../../assets/rolo-komarnik.png";
import pliseKomarnik from "../../assets/plise.png";
import fiksniKomarnik from "../../assets/fiksni-komarnik.png";

// slike roletne
import crossCutRoletna from "../../assets/roletnecross.png";
import roletna from "../../assets/roletne.png";

// slika garazna
import garaznaVrata from "../../assets/garazna.png";

const Accessories = () => {
  return (
    <div className="py-5">
      {/* HERO */}
      <div className="text-center mb-5">
        <h3 className="fw-bold text-primary mb-3">
          Roletne, komarnici i garažna vrata
        </h3>
        <p className="text-muted fs-6 mx-auto" style={{ maxWidth: "700px" }}>
          Naši dodatni elementi ne samo da upotpunjuju izgled vašeg doma već i
          značajno doprinose udobnosti, sigurnosti i funkcionalnosti prostora.
        </p>
      </div>

      {/* ROLETNE */}
      <div className="mb-5">
        <h4 className="fw-bold text-secondary mb-3">Roletne</h4>
        <p className="text-muted mb-4">
          Efikasna zaštita od sunca i neželjenih pogleda. Pored estetskog
          doprinosa, roletne obezbeđuju i bolju termo i zvučnu izolaciju.
        </p>
        <Row xs={1} md={2} className="g-4">
          <Col>
            <Card className="shadow-sm border-0 rounded-4 h-100">
              <Image
                src={roletna}
                alt="Roletna"
                fluid
                className="rounded-top"
              />
              <Card.Body>
                <Card.Title className="fw-bold">Klasične roletne</Card.Title>
                <Card.Text className="text-muted">
                  Klasično rešenje koje se uklapa u svaku fasadu, dostupno u
                  različitim bojama i materijalima.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="shadow-sm border-0 rounded-4 h-100">
              <Image
                src={crossCutRoletna}
                alt="Cross-cut roletna"
                fluid
                className="rounded-top"
              />
              <Card.Body>
                <Card.Title className="fw-bold">Cross-cut roletne</Card.Title>
                <Card.Text className="text-muted">
                  Moderniji sistem sa unapređenom izradom i boljom izolacijom,
                  idealan za nove stambene objekte.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      {/* KOMARNICI */}
      <div className="mb-5">
        <h4 className="fw-bold text-secondary mb-3">Komarnici</h4>
        <p className="text-muted mb-4">
          Komarnici pružaju diskretnu i efikasnu zaštitu od insekata, uz
          maksimalnu prozračnost i prirodnu ventilaciju.
        </p>
        <Row xs={1} md={3} className="g-4">
          <Col>
            <Card className="shadow-sm border-0 rounded-4 h-100">
              <Image
                src={roloKomarnik}
                alt="Rolo komarnik"
                fluid
                className="rounded-top"
              />
              <Card.Body>
                <Card.Title className="fw-bold">Rolo komarnik</Card.Title>
                <Card.Text className="text-muted">
                  Praktičan sistem na povlačenje koji se lako montira i koristi.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="shadow-sm border-0 rounded-4 h-100">
              <Image
                src={pliseKomarnik}
                alt="Plise komarnik"
                fluid
                className="rounded-top"
              />
              <Card.Body>
                <Card.Title className="fw-bold">Plise komarnik</Card.Title>
                <Card.Text className="text-muted">
                  Elegantno rešenje sa harmonika sistemom, pogodno za balkonska vrata.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="shadow-sm border-0 rounded-4 h-100">
              <Image
                src={fiksniKomarnik}
                alt="Fiksni komarnik"
                fluid
                className="rounded-top"
              />
              <Card.Body>
                <Card.Title className="fw-bold">Fiksni komarnik</Card.Title>
                <Card.Text className="text-muted">
                  Najjednostavniji i najpovoljniji tip zaštite, pogodan za prozore
                  koji se retko otvaraju.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      {/* GARAŽNA VRATA */}
      <div>
        <h4 className="fw-bold text-secondary mb-3">Garažna vrata</h4>
        <p className="text-muted mb-4">
          Sigurno i praktično rešenje za sve tipove garaža. Naša vrata izrađena su
          od kvalitetnih materijala, sa raznim mogućnostima otvaranja i
          dodatnim sigurnosnim funkcijama.
        </p>
        <Row className="g-4">
          <Col md={8} lg={6}>
            <Card className="shadow-sm border-0 rounded-4">
              <Image
                src={garaznaVrata}
                alt="Garažna vrata"
                fluid
                className="rounded-top"
              />
              <Card.Body>
                <Card.Title className="fw-bold">Garažna vrata</Card.Title>
                <Card.Text className="text-muted">
                  Dostupna kao segmentna, rolo ili klizna, sa opcijom daljinskog
                  upravljanja.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Accessories;
