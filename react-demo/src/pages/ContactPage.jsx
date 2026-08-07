import {
  EnvelopeFill,
  TelephoneFill,
  GeoAltFill,
  Clock,
  ArrowUpRight,
} from "react-bootstrap-icons";
import Reveal from "../components/Reveal";
import heroImg from "../assets/klizni.jpg";
import "./ContactPage.css";

const ContactPage = () => {
  return (
    <div className="contact">
      {/* HERO */}
      <section
        className="contact-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="contact-hero__scrim" />
        <div className="contact-hero__content">
          <Reveal>
            <span className="eyebrow eyebrow-on-dark">Kontakt</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="hero-display contact-hero__title">
              Da razgovaramo <br />
              <em>o vašem projektu.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="contact-hero__lead">
              Merenje, ponuda i savet — bez obaveze. Odgovaramo istog dana.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="section">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <div className="contact-grid">
            <Reveal>
              <a href="tel:+381615641680" className="contact-card">
                <div className="contact-card__icon">
                  <TelephoneFill />
                </div>
                <div className="contact-card__label">Pozovite</div>
                <div className="contact-card__value">+381 61 564 1680</div>
                <div className="contact-card__extra">+381 60 564 1680</div>
                <span className="contact-card__cta">
                  Pozovi sada <ArrowUpRight />
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.06}>
              <a
                href="mailto:micaamiks@gmail.com"
                className="contact-card"
              >
                <div className="contact-card__icon">
                  <EnvelopeFill />
                </div>
                <div className="contact-card__label">Pišite</div>
                <div className="contact-card__value">micaamiks@gmail.com</div>
                <div className="contact-card__extra">Za ponude, upite i konsultacije</div>
                <span className="contact-card__cta">
                  Pošalji email <ArrowUpRight />
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.12}>
              <a
                href="https://maps.google.com/?q=Miks+Stolarija+Vrela+7+Užice"
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <div className="contact-card__icon">
                  <GeoAltFill />
                </div>
                <div className="contact-card__label">Posetite</div>
                <div className="contact-card__value">Vrela 7</div>
                <div className="contact-card__extra">31000 Užice, Srbija</div>
                <span className="contact-card__cta">
                  Otvori u Mapama <ArrowUpRight />
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal className="contact-hours">
            <div className="contact-hours__icon">
              <Clock />
            </div>
            <div>
              <div className="contact-hours__label">Radno vreme</div>
              <div className="contact-hours__grid">
                <div>
                  <div className="contact-hours__day">Ponedeljak — Petak</div>
                  <div className="contact-hours__time">08:00 — 16:00</div>
                </div>
                <div>
                  <div className="contact-hours__day">Subota</div>
                  <div className="contact-hours__time">09:00 — 13:00</div>
                </div>
                <div>
                  <div className="contact-hours__day">Nedelja</div>
                  <div className="contact-hours__time">Zatvoreno</div>
                </div>
              </div>
              <div className="contact-hours__note">
                Poseta radionici uz najavu telefonom.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAP */}
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <Reveal>
            <div className="contact-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4890.346821409698!2d19.8576187!3d43.835155799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47582bc69e28363d%3A0x5eacbe89964abbf4!2sMiks%20Stolarija%20-%20ALU%20PVC!5e1!3m2!1sen!2srs!4v1758739758671!5m2!1sen!2srs"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa lokacije MIKS Stolarija - Užice, Vrela 7"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
