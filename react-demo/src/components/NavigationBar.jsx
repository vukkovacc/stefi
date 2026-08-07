import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { List, X } from "react-bootstrap-icons";
import logo from "../assets/miks-logo.png";
import "./NavigationBar.css";

const links = [
  { to: "/", label: "Početna" },
  { to: "/work", label: "Proizvodi" },
  { to: "/about", label: "O nama" },
  { to: "/contact", label: "Kontakt" },
];

const NavigationBar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setScrolled(window.scrollY > 12);
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`nav ${solid ? "nav--solid" : "nav--transparent"}`}>
      <div className="nav__inner">
        <Link to="/" className="nav__brand" aria-label="MIKS Stolarija — početna">
          <img src={logo} alt="" className="nav__logo" />
          <span className="nav__brand-text">
            <span className="nav__brand-name">MIKS</span>
            <span className="nav__brand-sub">stolarija</span>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Glavna navigacija">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`nav__link ${
                location.pathname === l.to ? "is-active" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav__cta">
          <Link to="/contact" className="btn-brand btn-sm-pill nav__cta-btn">
            Zatražite ponudu
          </Link>
        </div>

        <button
          type="button"
          className="nav__burger"
          aria-label={open ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <List size={26} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`nav__drawer ${open ? "is-open" : ""}`}>
        <nav className="nav__drawer-links" aria-label="Mobilna navigacija">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`nav__drawer-link ${
                location.pathname === l.to ? "is-active" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-brand nav__drawer-cta">
            Zatražite ponudu
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default NavigationBar;
