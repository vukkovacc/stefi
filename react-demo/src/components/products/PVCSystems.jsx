import React, { useState } from "react";
import { Card, ListGroup, Badge, Row, Col, Button, Modal } from "react-bootstrap";
import mm70 from "../../assets/70mm.jpg";
import mm76 from "../../assets/76mm.jpg";
import mm88 from "../../assets/88mm.jpg";

const PVCSystems = () => {
  const [selectedSystem, setSelectedSystem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const isMobile = window.innerWidth <= 768;

  
  const systems = [ 
    {
      id: "76",
      title: "Trocal 76 sa srednjim zaptivanjem",
      img: mm76,
      desc: "Moderan PVC sistem sa odličnom toplotnom izolacijom i dugotrajnošću.",
      details: `Trocal 76 predstavlja savremen 6-komorni sistem sa dubinom ugradnje od 76 mm i srednjim zaptivanjem. 
  Ovaj sistem objedinjuje visok stepen energetske efikasnosti, zvučnu izolaciju i pouzdanu sigurnost. 
  Dizajniran je tako da omogući fleksibilnost kod izbora stakala, uključujući dvostruko i trostruko zastakljivanje. 

  Sa svojim savremenim izgledom, Trocal 76 nudi balans između funkcionalnosti, ekonomičnosti i estetike. 
  Dodatna prednost je široka ponuda boja i dekora, što omogućava usklađivanje sa različitim stilovima enterijera i eksterijera. 

  Ovaj profil je optimalan izbor za one koji žele dobru toplotnu zaštitu i savremeni izgled prozora po povoljnoj ceni.`,
      features: [
        "Dubina ugradnje rama: 76 mm",
        "6-komorna tehnologija",
        "Poboljšana toplotna izolacija",
        "Mogućnost dvostrukog i trostrukog zastakljivanja",
        "Visoka energetska efikasnost",
        "Zvučna izolacija do 47 dB",
        "Širok izbor dekora i boja",
        "Pouzdana sigurnost i stabilnost",
        "Moderan dizajn sa uskim vidnim površinama",
      ],
    },
    {
      id: "70",
      title: "70mm - Trocal 70 CL – 5 komora",
      img: mm70,
      desc: "Praktičan i cenovno povoljan sistem za standardne zahteve.",
      details: `Pri izboru prozora ne bi trebalo da pristajete na kompromis, jer su sigurnost i udobnost odrednice današnjeg kvaliteta življenja.

  Prozori iz Trocal 70CL – 5 komora, Vam nude proizvod sa viškom vrednosti. Koncipirani po aktuelnom stanju tehnike pružaju mnoge mogućnosti individualnog uređenja.

  Izborom Trocal 70 CL – 5 komora, vidno ćete uštedeti na troškovima grejanja i povećati ušuškanost u Vašim prostorijama. Petokomorna tehnologija i dubina ugradnje od 70 mm osetno doprinose toplotnoj zaštiti. Integrisanjem stakla u ovaj sistem, dobija se zvučna izolacija koja bolje upija i odbija zvučne talase.

  Dubina ugradnje od 70 mm i osa od 13 mm pružaju znatnu protivprovalnu zaštitu. Obijanje prozora je otežano dubinom ugradnje, koja omogućava deblje zastakljivanje. U ovaj sistem se mogu ugraditi sigurnosni okovi, koji dublje naležu u štok od uobičajenog.

  Prethodnik CL sistema, pri čemu CL označava “classic” i klasičan izgled profila, je širom sveta prodavan u milionima primeraka. Ovaj sistem može bez problema da iznese dvostruka i trostruka stakla. Ispunjava zahteve tržišta i za Vas predstavlja sigurnu kupovinu.`,
      features: [
        "Visoka toplotna izolacija Uf-vrednost 1,3 W/(m²K)",
        "Zvučna izolacija do 45 dB",
        "Dubina ugradnje 70 mm",
        "5-komorna tehnologija",
        "Dostupna rešenja protoka vazduha",
        "Moderan, klasičan dizajn",
        "Širok izbor dekora drveta i boja",
        "Dodatna sigurnost sa 13 mm osom",
        "Poboljšana statika",
      ],
    },
    {
      id: "88",
      title: "88mm - TROCAL srednje zaptivanje – standard",
      img: mm88,
      desc: "Premium PVC sistem sa naprednim izolacionim svojstvima.",
      details: `Budućnost je stigla – velike površine prozora, elegantan dizajn, visok stepen zvučne i toplotne izolacije kao i izvanredna sigurnost – inovativan prozor TROCAL 88 ispunjava sve današnje i buduće zahteve. 

  Ovaj PVC prozor sa dubinom ugradnje od 88 mm nudi zahvaljujući modularnosti i upgrade tehnologiji najviši stepen rentabilnosti i individualnosti. 

  Pomoću visoko stabilne konstrukcije profila, omogućena je ugradnja trostrukih i sigurnosnih stakala velikih površina, do maksimalne debljine 56 mm. Time se postižu izuzetne vrednosti zvučne izolacije i maksimalni komfor. 

  Pozitivan efekat predstavljaju solarni dobici i smanjenje potrošnje energije, naročito zimi. 
  Nov TROCAL 88, sedmokomorni sistem sa srednjim zaptivanjem, dostiže u standardnoj izradi visoke energetske zahteve pasivnih kuća. Koeficijent prolaza toplote od Uf = 0,95 W/(m²K) postiže se već sa paketom stakla debljine 48 mm, a sa dodatnim termo-ulošcima dostiže i Uf = 0,88 W/(m²K). 

  Program TROCAL boja i dekora nudi širok izbor – od klasične bele, preko dekora drveta do univerzalnih i metalik boja. 
  Naše greenline načelo: energetski efikasni prozorski sistemi, stabilizatori u svežem materijalu bez učešća olova i inteligentan koncept recikliranja, pružaju dodatnu dugotrajnost profila.`,
      features: [
        "Dubina ugradnje: 88 mm",
        "7-komorna tehnologija",
        "Uf-vrednost do 0,95 W/(m²K), uz termo-uloške do 0,88 W/(m²K)",
        "Pogodan za pasivne kuće (ift smernica WA-15/2)",
        "Mogućnost trostrukog i sigurnosnog stakla do 56 mm",
        "Visoka zvučna izolacija",
        "Velike staklene površine za maksimalnu svetlost",
        "Izvanredna protivprovalna zaštita",
        "Širok izbor boja i dekora (PVC bela, dekor folije, metalik boje)",
        "Jednostavno održavanje, duga trajnost",
      ],
    },
  ];

  const handleSelect = (item) => {
    setSelectedSystem(item);
    if (isMobile) {
      setShowModal(true);
    }
  };

  return (
    <Card className="shadow-lg border-0 rounded-4">
      <Card.Body>
        <div className="d-flex align-items-center justify-content-between mb-2">
          <Card.Title className="mb-0 text-primary fw-bold">
            PVC sistemi prozora i ulaznih vrata
          </Card.Title>
          <Badge bg="primary">Top izbor</Badge>
        </div>
        <Card.Text className="text-secondary">
          Naši PVC sistemi pružaju odličnu termo i zvučnu izolaciju.
        </Card.Text>

        {/* Kartice */}
        <Row xs={1} md={1} lg={3} className="g-4">
          {systems.map((item) => (
            <Col key={item.id}>
              <Card
                className={`h-100 border-0 shadow-lg rounded-4 ${
                  selectedSystem?.id === item.id ? "border border-primary" : ""
                }`}
              >
                <Card.Img
                  variant="top"
                  src={item.img}
                  alt={item.title}
                  style={{ height: "250px", objectFit: "contain" }}
                />
                <Card.Body>
                  <Card.Title className="text-primary fw-bold">{item.title}</Card.Title>
                  <Card.Text className="text-secondary">{item.desc}</Card.Text>
                  <Button
                    variant="dark"
                    size="sm"
                    onClick={() => handleSelect(item)}
                  >
                    {selectedSystem?.id === item.id ? "Odabrano" : "Prikaži detalje"}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Detalji za desktop */}
        {!isMobile && selectedSystem && (
          <Card className="mt-5 border-0 shadow rounded-4">
            <Card.Body>
              <Row>
                <Col lg={5} className="d-flex align-items-center">
                  <Card.Img
                    src={selectedSystem.img}
                    alt={selectedSystem.title}
                    style={{ maxHeight: "350px", objectFit: "contain" }}
                  />
                </Col>
                <Col lg={7}>
                  <h3 className="fw-bold text-dark">{selectedSystem.title}</h3>
                  <p className="text-secondary" style={{ whiteSpace: "pre-line" }}>
                    {selectedSystem.details}
                  </p>
                  <h5 className="fw-bold mt-4">Karakteristike:</h5>
                  <ListGroup className="mb-3">
                    {selectedSystem.features.map((f, i) => (
                      <ListGroup.Item key={i}>{f}</ListGroup.Item>
                    ))}
                  </ListGroup>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        )}

        {/* Modal za mobilni */}
        {isMobile && selectedSystem && (
          <Modal show={showModal} onHide={() => setShowModal(false)} fullscreen>
            <Modal.Header closeButton>
              <Modal.Title>{selectedSystem.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Card.Img
                src={selectedSystem.img}
                alt={selectedSystem.title}
                style={{ maxHeight: "250px", objectFit: "contain", marginBottom: "1rem" }}
              />
              <p className="text-secondary" style={{ whiteSpace: "pre-line" }}>
                {selectedSystem.details}
              </p>
              <h5 className="fw-bold mt-4">Karakteristike:</h5>
              <ListGroup>
                {selectedSystem.features.map((f, i) => (
                  <ListGroup.Item key={i}>{f}</ListGroup.Item>
                ))}
              </ListGroup>
            </Modal.Body>
          </Modal>
        )}
      </Card.Body>
    </Card>
  );
};

export default PVCSystems;
