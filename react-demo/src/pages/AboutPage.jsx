import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { PatchCheckFill, Award, Headset } from "react-bootstrap-icons";
import "./AboutPage.css";

import heroImg from "../assets/garazna.png";
import storyImg from "../assets/klizni.jpg";
import pvcImg from "../assets/88mm.jpg";
import aluminumImg from "../assets/alh.webp";
import panelsImg from "../assets/alupanel.png";
import slidingImg from "../assets/klizni.jpg";
import accessoriesImg from "../assets/roletne.png";

const yearsOfExperience = new Date().getFullYear() - 2007;

const stats = [
  { value: `${yearsOfExperience}+`, label: "godina iskustva" },
  { value: "5", label: "kategorija proizvoda" },
  { value: "3", label: "PVC sistema u ponudi (70/76/88mm)" },
];

const categories = [
  {
    title: "PVC sistemi",
    img: pvcImg,
    text: "Prozori i vrata sa odličnom toplotnom i zvučnom izolacijom.",
  },
  {
    title: "Aluminijumski sistemi",
    img: aluminumImg,
    text: "Moderna, izdržljiva rešenja za velike staklene površine.",
  },
  {
    title: "Paneli",
    img: panelsImg,
    text: "Ulazna vrata i paneli u različitim dezenima i bojama.",
  },
  {
    title: "Klizni sistemi",
    img: slidingImg,
    text: "Praktična rešenja koja štede prostor i uklapaju se u svaki enterijer.",
  },
  {
    title: "Roletne i dodaci",
    img: accessoriesImg,
    text: "Roletne, komarnici i dodatna oprema za vaš dom.",
  },
];

const values = [
  {
    icon: <PatchCheckFill />,
    title: "Kvalitet izrade",
    text: "Radimo sa proverenim profilima i okovima, uz pažnju posvećenu svakom detalju ugradnje.",
  },
  {
    icon: <Award />,
    title: `${yearsOfExperience}+ godina u zanatu`,
    text: "Od 2007. godine gradimo iskustvo kroz stotine izvedenih projekata u Užicu i okolini.",
  },
  {
    icon: <Headset />,
    title: "Podrška posle ugradnje",
    text: "Tu smo i nakon završenog posla – za servis, podešavanje i dodatna pitanja.",
  },
];

const AboutPage = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <div
        className="about-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <Container className="text-center">
          <div className="eyebrow">MIKS – AL i PVC stolarija</div>
          <h1 className="display-4 fw-bold mb-0">O nama</h1>
          <div className="about-hero-accent" />
          <p className="lead mx-auto" style={{ maxWidth: "560px" }}>
            Porodična firma iz Užica koja od 2007. godine izrađuje i ugrađuje
            kvalitetnu PVC i aluminijumsku stolariju.
          </p>
          <Button as={Link} to="/contact" variant="light" size="lg">
            Kontaktirajte nas
          </Button>
        </Container>
      </div>

      {/* Ko smo mi */}
      <Container className="py-5">
        <Row className="align-items-center g-5">
          <Col md={6}>
            <h2 className="fw-bold mb-3">Ko smo mi</h2>
            <p>
              MIKS je porodična firma sa sedištem u Užicu, osnovana 2007.
              godine. Bavimo se izradom i ugradnjom PVC i aluminijumske
              stolarije – od prozora i vrata, preko kliznih sistema i panela,
              do roletni i komarnika.
            </p>
            <p>
              Svaki posao radimo po meri: konsultacije na terenu, precizno
              merenje i ugradnju izvodi naš tim, bez podizvođača i bez
              prečica.
            </p>
            <p className="mb-0">
              Sarađujemo sa proverenim proizvođačima profila, što nam
              omogućava da ponudimo rešenja za različite potrebe i budžete.
            </p>
          </Col>
          <Col md={6}>
            <div className="about-story-img-wrap">
              <img src={storyImg} alt="Klizni sistem – primer izrade" />
            </div>
          </Col>
        </Row>
      </Container>

      {/* Stats */}
      <div className="about-stats py-5">
        <Container>
          <Row className="text-center g-4">
            {stats.map((s) => (
              <Col md={4} key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* Cime se bavimo */}
      <Container className="py-5">
        <h2 className="fw-bold text-center mb-2">Čime se bavimo</h2>
        <p className="text-secondary text-center mb-5">
          Pregled naših osnovnih kategorija proizvoda.
        </p>
        <Row className="g-4 justify-content-center">
          {categories.map((c) => (
            <Col md={6} lg={4} key={c.title}>
              <Link to="/work" className="about-work-card card shadow-sm">
                <div className="about-work-img">
                  <img src={c.img} alt={c.title} />
                </div>
                <Card.Body>
                  <Card.Title className="fw-bold">{c.title}</Card.Title>
                  <Card.Text className="text-secondary">{c.text}</Card.Text>
                  <span className="about-work-link">Pogledaj više →</span>
                </Card.Body>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Vrednosti */}
      <Container className="py-5">
        <Row className="g-4 text-center">
          {values.map((v) => (
            <Col md={4} key={v.title}>
              <div className="about-value-icon">{v.icon}</div>
              <h5 className="fw-bold">{v.title}</h5>
              <p className="text-secondary mb-0">{v.text}</p>
            </Col>
          ))}
        </Row>
      </Container>

      {/* CTA */}
      <div className="about-cta py-5 text-center">
        <Container>
          <h3 className="fw-bold mb-2">Planirate zamenu stolarije?</h3>
          <p className="mb-4" style={{ opacity: 0.85 }}>
            Javite nam se za besplatnu konsultaciju i ponudu po meri.
          </p>
          <Button as={Link} to="/contact" variant="light" size="lg">
            Zatražite ponudu
          </Button>
        </Container>
      </div>
    </div>
  );
};

export default AboutPage;
