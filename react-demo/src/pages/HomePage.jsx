import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Tools,
  Headset,
  GeoAltFill,
} from "react-bootstrap-icons";
import Reveal from "../components/Reveal";
import "./HomePage.css";

import heroImg from "../assets/background.webp";
import pvcImg from "../assets/88mm.jpg";
import aluImg from "../assets/alh.webp";
import slidingImg from "../assets/klizni.jpg";
import panelsImg from "../assets/alupanel.png";
import accImg from "../assets/roletne.png";

const yearsOfExperience = new Date().getFullYear() - 2007;

const categories = [
  {
    kicker: "01",
    title: "PVC sistemi",
    text: "Trocal 70, 76 i 88 mm. Petokomorne i sedmokomorne konstrukcije za pasivne kuće.",
    img: pvcImg,
  },
  {
    kicker: "02",
    title: "Aluminijumski sistemi",
    text: "AL Termo, Akordion, SSi 128, AL Hladni — od velikih staklenih zidova do pregrada.",
    img: aluImg,
  },
  {
    kicker: "03",
    title: "Klizni sistemi",
    text: "MACO Move SK — visoki klizni elementi do 200 kg, terase i balkoni.",
    img: slidingImg,
  },
  {
    kicker: "04",
    title: "Paneli za vrata",
    text: "PVC i aluminijumski paneli u širokoj paleti dezena i boja.",
    img: panelsImg,
  },
  {
    kicker: "05",
    title: "Roletne i dodaci",
    text: "Klasične i cross-cut roletne, komarnici, garažna vrata — sve iz jedne kuće.",
    img: accImg,
  },
];

const values = [
  {
    icon: <Tools />,
    title: "Sami merimo i ugrađujemo",
    text: "Bez podizvođača. Od prvog telefona do završne obloge — isti tim, ista odgovornost.",
  },
  {
    icon: <Award />,
    title: `${yearsOfExperience}+ godina u zanatu`,
    text: "Od 2007. porodični posao. Stotine izvedenih objekata u Užicu i okolini.",
  },
  {
    icon: <Headset />,
    title: "Podrška posle ugradnje",
    text: "Servis, podešavanje okova, saveti o održavanju — javite se i posle godina.",
  },
];

const HomePage = () => {
  return (
    <div className="home">
      {/* HERO */}
      <section className="home-hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="home-hero__scrim" />
        <div className="home-hero__content">
          <motion.span
            className="eyebrow eyebrow-on-dark"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            MIKS Stolarija · Užice · od 2007.
          </motion.span>

          <motion.h1
            className="hero-display home-hero__title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Prozori i vrata <br />
            <em>koji traju dugo.</em>
          </motion.h1>

          <motion.p
            className="home-hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            PVC i aluminijumska stolarija po meri. Trocal, MACO okovi, ugradnja
            koju izvodi porodični tim.
          </motion.p>

          <motion.div
            className="home-hero__cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            <Link to="/work" className="btn-brand">
              Pogledajte proizvode <ArrowRight />
            </Link>
            <Link to="/contact" className="btn-brand-outline-light">
              Zatražite ponudu
            </Link>
          </motion.div>
        </div>

        <div className="home-hero__marquee" aria-hidden="true">
          <span>Trocal 70 · 76 · 88</span>
          <span>MACO Move SK</span>
          <span>AL Termo · Akordion · SSi 128</span>
          <span>Roletne · Komarnici · Paneli</span>
          <span>Užice · Vrela 7</span>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="home-intro section-tight">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <div className="home-intro__grid">
            <Reveal className="home-intro__stat">
              <div className="home-intro__stat-num">{yearsOfExperience}+</div>
              <div className="home-intro__stat-label">godina iskustva</div>
            </Reveal>
            <Reveal className="home-intro__stat" delay={0.05}>
              <div className="home-intro__stat-num">5</div>
              <div className="home-intro__stat-label">kategorija proizvoda</div>
            </Reveal>
            <Reveal className="home-intro__stat" delay={0.1}>
              <div className="home-intro__stat-num">100%</div>
              <div className="home-intro__stat-label">sopstvena ugradnja</div>
            </Reveal>
            <Reveal className="home-intro__stat" delay={0.15}>
              <div className="home-intro__stat-num">Užice</div>
              <div className="home-intro__stat-label">i okolina</div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE — alternating rows */}
      <section className="section">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <div className="showcase__head">
            <Reveal>
              <span className="eyebrow">Naši radovi</span>
              <h2 className="section-title mt-2">
                Pet kategorija. Jedno merilo kvaliteta.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead showcase__head-lead">
                Nudimo kompletan asortiman stolarije za stambene i poslovne
                objekte — profili, okovi i završna obrada pažljivo izabrani.
              </p>
            </Reveal>
          </div>

          <div className="showcase__list">
            {categories.map((c, i) => (
              <Reveal key={c.title} y={40}>
                <Link to="/work" className={`showcase__row ${i % 2 ? "is-reverse" : ""}`}>
                  <div className="showcase__media">
                    <img src={c.img} alt={c.title} loading="lazy" />
                  </div>
                  <div className="showcase__copy">
                    <span className="showcase__kicker">{c.kicker}</span>
                    <h3 className="showcase__title">{c.title}</h3>
                    <p className="showcase__text">{c.text}</p>
                    <span className="showcase__link">
                      Detalji <ArrowRight />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section section-warm">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <Reveal>
            <span className="eyebrow">Zašto MIKS</span>
            <h2 className="section-title mt-2">Zanat, ne akvizicija.</h2>
          </Reveal>
          <div className="values__grid">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} y={30}>
                <div className="values__card">
                  <div className="values__icon">{v.icon}</div>
                  <h3 className="values__title">{v.title}</h3>
                  <p className="values__text">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta section-dark section">
        <div className="container-fluid" style={{ maxWidth: 1100 }}>
          <div className="home-cta__grid">
            <Reveal>
              <span className="eyebrow eyebrow-on-dark">Sledeći korak</span>
              <h2 className="section-title home-cta__title">
                Planirate zamenu stolarije?
              </h2>
              <p className="lead home-cta__lead">
                Dođemo, izmerimo, napravimo ponudu bez obaveze. Odgovaramo istog
                dana.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="home-cta__actions">
                <Link to="/contact" className="btn-brand">
                  Zatražite ponudu <ArrowRight />
                </Link>
                <div className="home-cta__meta">
                  <GeoAltFill />
                  <span>Vrela 7, 31000 Užice</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
