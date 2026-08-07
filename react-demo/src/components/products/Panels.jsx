import { ArrowUpRight, CheckCircleFill, Download } from "react-bootstrap-icons";
import aluKatalog from "../../assets/katalog_ALU.pdf";
import alu from "../../assets/alupanel.png";
import pvc from "../../assets/pvcpanel.png";

const benefits = [
  "Širok izbor dizajna — od minimalističkih linija do dekorisanih panela",
  "Dugotrajnost i otpornost — kvalitetni materijali otporni na spoljne uslove",
  "Energetska efikasnost — dobra toplotna i zvučna izolacija",
  "Jednostavno održavanje — lako čišćenje, niski troškovi",
];

const Panels = () => {
  return (
    <div>
      <div className="p-section-head">
        <div>
          <span className="eyebrow">Paneli za vrata</span>
          <h2 className="section-title mt-2">
            PVC i aluminijumski paneli — <br />prvi utisak vašeg doma.
          </h2>
        </div>
        <p className="lead">
          Ulazna vrata su prvo što gost vidi. Naši paneli spajaju estetiku,
          funkcionalnost i dugotrajnost — bilo klasika ili moderan dizajn.
        </p>
      </div>

      <div className="p-grid p-grid--2">
        <article className="p-card">
          <div className="p-card__media p-card__media--tall">
            <img src={pvc} alt="PVC paneli" loading="lazy" />
          </div>
          <div className="p-card__body">
            <span className="p-card__kicker">Za dom</span>
            <h3 className="p-card__title">PVC paneli</h3>
            <p className="p-card__text">
              Laki za održavanje, energetski efikasni, dostupni u širokoj
              paleti dezena i boja. Idealno rešenje za domove koji traže
              dugotrajnost i estetiku.
            </p>
            <div className="p-card__actions">
              <a
                href="http://www.calcacak.rs/pvc.html"
                target="_blank"
                rel="noreferrer"
                className="btn-brand-outline btn-sm-pill"
              >
                Pogledajte kolekciju <ArrowUpRight />
              </a>
            </div>
          </div>
        </article>

        <article className="p-card">
          <div className="p-card__media p-card__media--tall">
            <img src={alu} alt="ALU paneli" loading="lazy" />
          </div>
          <div className="p-card__body">
            <span className="p-card__kicker">Za savremen izgled</span>
            <h3 className="p-card__title">Aluminijumski paneli</h3>
            <p className="p-card__text">
              Moderan izgled, otpornost na vremenske uslove i mogućnost
              sofisticiranih dizajnerskih rešenja za poslovne i stambene
              objekte.
            </p>
            <div className="p-card__actions">
              <a href={aluKatalog} download className="btn-brand btn-sm-pill">
                <Download /> Preuzmite ALU katalog
              </a>
            </div>
          </div>
        </article>
      </div>

      <div className="p-subsection" style={{ marginTop: "4rem" }}>
        <div className="p-subhead">
          <h3 className="p-subhead__title">Zašto naši paneli</h3>
          <p className="p-subhead__text">
            Nezavisno od toga da li birate PVC ili aluminijum, panele biramo po
            istim kriterijumima.
          </p>
        </div>
        <div className="p-benefits">
          {benefits.map((b) => (
            <div key={b} className="p-benefit">
              <CheckCircleFill className="p-benefit__icon" />
              <span>{b}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-subsection" style={{ marginTop: "3rem" }}>
        <div className="p-info-grid">
          <div className="p-info-card">
            <div className="p-info-card__label">Mogućnosti</div>
            <h4 className="p-info-card__title">Prilagođavanje po projektu</h4>
            <p>
              Dostupni u različitim bojama, dezenima i obradama — mat, sjaj,
              drvo dekor, 3D efekti. Staklene umetke, inox dodatke i reljefne
              detalje kombinujemo po želji.
            </p>
          </div>
          <div className="p-info-card">
            <div className="p-info-card__label">Tehnički podaci</div>
            <h4 className="p-info-card__title">Karakteristike</h4>
            <ul>
              <li>Debljina: 24 — 36 mm</li>
              <li>Otpornost na UV zrake i vlagu</li>
              <li>Izrada po meri i zahtevima projekta</li>
              <li>Kompatibilnost sa različitim sistemima</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Panels;
