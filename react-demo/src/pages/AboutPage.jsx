import { Link } from "react-router-dom";
import {
  ArrowRight,
  PatchCheckFill,
  Award,
  Headset,
  Tools,
} from "react-bootstrap-icons";
import Reveal from "../components/Reveal";
import "./AboutPage.css";

import heroImg from "../assets/garazna.png";
import storyImg from "../assets/klizni.jpg";

const yearsOfExperience = new Date().getFullYear() - 2007;

const stats = [
  { value: `${yearsOfExperience}+`, label: "godina iskustva" },
  { value: "5", label: "kategorija proizvoda" },
  { value: "3", label: "PVC sistema (70 · 76 · 88 mm)" },
  { value: "Užice", label: "sedište i područje rada" },
];

const values = [
  {
    icon: <PatchCheckFill />,
    title: "Kvalitet izrade",
    text: "Radimo sa proverenim profilima i okovima. Svaki ugao, svaki spoj — kao da je za nas.",
  },
  {
    icon: <Award />,
    title: `${yearsOfExperience}+ godina u zanatu`,
    text: "Od 2007. gradimo iskustvo kroz stotine objekata u Užicu i okolini.",
  },
  {
    icon: <Tools />,
    title: "Sami merimo i ugrađujemo",
    text: "Bez podizvođača. Merenje, izrada i ugradnja — isti tim, ista odgovornost.",
  },
  {
    icon: <Headset />,
    title: "Podrška posle ugradnje",
    text: "Servis okova, dopuna dihtunga, savet o održavanju — javite se i posle godina.",
  },
];

const timeline = [
  {
    year: "2007",
    title: "Osnivanje",
    text: "Otvaramo radionicu u Užicu i počinjemo sa PVC stolarijom.",
  },
  {
    year: "2012",
    title: "Aluminijum",
    text: "Proširujemo asortiman AL Termo i hladnim aluminijumskim konstrukcijama.",
  },
  {
    year: "2018",
    title: "Klizni sistemi",
    text: "Uvodimo MACO Move SK — visoki klizni elementi za terase i balkone.",
  },
  {
    year: "Danas",
    title: "Pun asortiman",
    text: "Pet kategorija proizvoda, sopstvena ugradnja, servis po pozivu.",
  },
];

const AboutPage = () => {
  return (
    <div className="about">
      {/* HERO */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="about-hero__scrim" />
        <div className="about-hero__content">
          <Reveal>
            <span className="eyebrow eyebrow-on-dark">O nama</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="hero-display about-hero__title">
              Porodični zanat, <br />
              <em>od 2007. godine.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="about-hero__lead">
              MIKS je porodična firma iz Užica. Merenje, izrada i ugradnja PVC i
              aluminijumske stolarije — sve u jednoj kući.
            </p>
          </Reveal>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <div className="about-story">
            <Reveal className="about-story__copy">
              <span className="eyebrow">Naša priča</span>
              <h2 className="section-title mt-2">
                Zanat koji se ne kupuje na policama.
              </h2>
              <p className="lead">
                Bavimo se stolarijom skoro dve decenije. Za to vreme naučili smo
                gde počinje kvalitet — a najčešće nije tamo gde ga svi traže.
              </p>
              <p>
                Radimo sa profilima Trocal i okovima MACO. Ne zato što se dobro
                oglašavaju, već zato što se posle deset godina i dalje otvaraju
                kao prvog dana. Ugradnju izvodi naš tim, bez podizvođača — jer
                najbolji profil ništa ne znači ako je krivo postavljen.
              </p>
              <p>
                Sarađujemo sa investitorima svih veličina — od individualnih
                stanova do većih objekata. Isti pristup, ista posvećenost.
              </p>
              <Link to="/work" className="btn-brand-ghost">
                Pogledajte proizvode <ArrowRight />
              </Link>
            </Reveal>
            <Reveal className="about-story__media" delay={0.1} y={40}>
              <div className="about-story__frame">
                <img src={storyImg} alt="Detalj klizni sistem" />
                <div className="about-story__caption">
                  <div className="about-story__caption-label">Trenutak iz radionice</div>
                  <div className="about-story__caption-text">
                    Priprema kliznog sistema za montažu
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS strip */}
      <section className="section-dark section-tight">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <div className="about-stats">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05}>
                <div className="about-stat">
                  <div className="about-stat__num">{s.value}</div>
                  <div className="about-stat__label">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <Reveal>
            <span className="eyebrow">Vrednosti</span>
            <h2 className="section-title mt-2">Kako radimo — svaki dan.</h2>
          </Reveal>
          <div className="about-values">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} y={30}>
                <div className="about-value">
                  <div className="about-value__icon">{v.icon}</div>
                  <h3 className="about-value__title">{v.title}</h3>
                  <p className="about-value__text">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section section-warm">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <Reveal>
            <span className="eyebrow">Putovanje</span>
            <h2 className="section-title mt-2">
              {yearsOfExperience}+ godina, jedan pravac.
            </h2>
          </Reveal>
          <div className="about-timeline">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08}>
                <div className="about-timeline__item">
                  <div className="about-timeline__year">{t.year}</div>
                  <div className="about-timeline__title">{t.title}</div>
                  <div className="about-timeline__text">{t.text}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark section">
        <div className="container-fluid" style={{ maxWidth: 900, textAlign: "center" }}>
          <Reveal>
            <h2 className="section-title" style={{ color: "#fff" }}>
              Spremni da počnemo?
            </h2>
            <p className="lead" style={{ color: "rgba(255,255,255,0.75)", marginTop: 12 }}>
              Dođemo, izmerimo, napravimo ponudu bez obaveze.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
              <Link to="/contact" className="btn-brand">
                Zatražite ponudu <ArrowRight />
              </Link>
              <Link to="/work" className="btn-brand-outline-light">
                Pogledajte proizvode
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
