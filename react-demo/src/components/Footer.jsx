import { Link } from "react-router-dom";
import { EnvelopeFill, TelephoneFill, GeoAltFill } from "react-bootstrap-icons";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo-row">
            <span className="footer__mark">MIKS</span>
            <span className="footer__sub">stolarija</span>
          </div>
          <p className="footer__blurb">
            Porodična firma iz Užica. Od 2007. godine izrađujemo i ugrađujemo
            PVC i aluminijumsku stolariju po meri.
          </p>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Sajt</div>
          <ul className="footer__list">
            <li>
              <Link to="/">Početna</Link>
            </li>
            <li>
              <Link to="/work">Proizvodi</Link>
            </li>
            <li>
              <Link to="/about">O nama</Link>
            </li>
            <li>
              <Link to="/contact">Kontakt</Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <div className="footer__col-title">Proizvodi</div>
          <ul className="footer__list">
            <li>PVC sistemi</li>
            <li>Aluminijumski sistemi</li>
            <li>Klizni sistemi</li>
            <li>Paneli za vrata</li>
            <li>Roletne i komarnici</li>
          </ul>
        </div>

        <div className="footer__col footer__contact">
          <div className="footer__col-title">Kontakt</div>
          <ul className="footer__list">
            <li>
              <TelephoneFill className="footer__icon" />
              <a href="tel:+381615641680">+381 61 564 1680</a>
            </li>
            <li>
              <TelephoneFill className="footer__icon" />
              <a href="tel:+381605641680">+381 60 564 1680</a>
            </li>
            <li>
              <EnvelopeFill className="footer__icon" />
              <a href="mailto:micaamiks@gmail.com">micaamiks@gmail.com</a>
            </li>
            <li>
              <GeoAltFill className="footer__icon" />
              <span>Vrela 7, 31000 Užice</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__base">
        <div className="footer__inner footer__base-inner">
          <span>© {year} MIKS Stolarija</span>
          <span className="footer__base-tag">Užice, Srbija</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
