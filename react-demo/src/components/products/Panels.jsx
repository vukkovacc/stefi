import { Card, Button, Row, Col } from "react-bootstrap";
import { CheckCircle } from "react-bootstrap-icons";
import aluKatalog from "../../assets/katalog_ALU.pdf";
import alu from "../../assets/alupanel.png";
import pvc from "../../assets/pvcpanel.png";


const Panels = () => {
  return (
    <div className="py-5">
      {/* HERO */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary mb-3">
          PVC i aluminijumski paneli
        </h2>
        <p className="text-muted fs-6 mx-auto" style={{ maxWidth: "700px" }}>
          Paneli za vrata i prozore predstavljaju savršen spoj estetike,
          funkcionalnosti i dugotrajnosti. Bilo da preferirate klasičan ili
          moderan dizajn, naši paneli se prilagođavaju svakom prostoru i daju
          poseban pečat vašem domu ili poslovnom objektu.
        </p>
      </div>

      {/* PVC vs ALU */}
      <Row className="g-4 mb-5">
        <Col md={6}>
          <Card className="border-0 shadow-sm h-100 rounded-4 overflow-hidden">
            <div className="product-img-box product-img-box-lg">
              <img src={pvc} alt="PVC paneli" />
            </div>
            <Card.Body className="p-4 text-center">
              <h5 className="fw-bold text-secondary mb-3">PVC paneli</h5>
              <p className="text-muted fs-6">
                Laki za održavanje, energetski efikasni i dostupni u širokoj paleti
                dezena i boja. Idealno rešenje za domove koji traže
                dugotrajnost i estetiku.
              </p>
              <Button
                variant="dark"
                href="http://www.calcacak.rs/pvc.html"
                target="_blank"
              >
                Pogledajte PVC panele
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="border-0 shadow-sm h-100 rounded-4 overflow-hidden">
            <div className="product-img-box product-img-box-lg">
              <img src={alu} alt="ALU paneli" />
            </div>
            <Card.Body className="p-4 text-center">
              <h5 className="fw-bold text-secondary mb-3">ALU paneli</h5>
              <p className="text-muted fs-6">
                Moderan izgled, otpornost na vremenske uslove i mogućnost
                sofisticiranih dizajnerskih rešenja za poslovne i stambene
                objekte.
              </p>
              <Button variant="dark" href={aluKatalog} download>
                Preuzmite ALU katalog
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Prednosti */}
      <div className="mb-5">
        <h4 className="fw-bold text-secondary mb-4 text-center">
          Zašto odabrati naše panele?
        </h4>
        <Row className="g-4 text-center">
          {[
            "Širok izbor dizajna – od minimalističkih linija do dekorisanih panela.",
            "Dugotrajnost i otpornost – kvalitetni materijali otporni na uslove.",
            "Energetska efikasnost – toplotna i zvučna izolacija.",
            "Jednostavno održavanje – lako čišćenje i niski troškovi.",
          ].map((text, i) => (
            <Col md={3} sm={6} key={i}>
              <div className="d-flex flex-column align-items-center">
                <CheckCircle className="text-primary fs-2 mb-2" />
                <p className="text-muted fs-6">{text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </div>

      {/* Info sekcije */}
      <Row className="g-4">
        <Col md={6}>
          <Card className="border-0 shadow-sm rounded-4 h-100">
            <Card.Body>
              <h5 className="fw-bold text-secondary mb-3">Mogućnosti prilagođavanja</h5>
              <p className="text-muted">
                Dostupni u različitim bojama, dezenima i obradama – mat, sjaj,
                drvo dekor, 3D efekti. Opcije staklenih umetaka, inox dodataka i
                reljefnih detalja omogućavaju da svaki panel bude unikatan.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="border-0 shadow-sm rounded-4 h-100">
            <Card.Body>
              <h5 className="fw-bold text-secondary mb-3">Tehničke karakteristike</h5>
              <ul className="text-muted fs-6 mb-0">
                <li>Debljina panela: 24mm – 36mm</li>
                <li>Otpornost na UV zrake i vlagu</li>
                <li>Izrada po meri i zahtevima projekta</li>
                <li>Kompatibilnost sa različitim sistemima vrata i prozora</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Panels;
