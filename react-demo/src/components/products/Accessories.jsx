import roloKomarnik from "../../assets/rolo-komarnik.png";
import pliseKomarnik from "../../assets/plise.png";
import fiksniKomarnik from "../../assets/fiksni-komarnik.png";
import crossCutRoletna from "../../assets/roletnecross.png";
import roletna from "../../assets/roletne.png";
import garaznaVrata from "../../assets/garazna.png";

const roletne = [
  {
    title: "Klasične roletne",
    img: roletna,
    text: "Klasično rešenje koje se uklapa u svaku fasadu — dostupno u različitim bojama i materijalima.",
  },
  {
    title: "Cross-cut roletne",
    img: crossCutRoletna,
    text: "Moderniji sistem sa unapređenom izradom i boljom izolacijom — idealan za nove objekte.",
  },
];

const komarnici = [
  {
    title: "Rolo komarnik",
    img: roloKomarnik,
    text: "Praktičan sistem na povlačenje koji se lako montira i koristi.",
  },
  {
    title: "Plise komarnik",
    img: pliseKomarnik,
    text: "Elegantno rešenje sa harmonika sistemom — pogodno za balkonska vrata.",
  },
  {
    title: "Fiksni komarnik",
    img: fiksniKomarnik,
    text: "Najjednostavniji i najpovoljniji tip zaštite — za prozore koji se retko otvaraju.",
  },
];

const Accessories = () => {
  return (
    <div>
      <div className="p-section-head">
        <div>
          <span className="eyebrow">Roletne i dodaci</span>
          <h2 className="section-title mt-2">
            Detalji koji upotpunjuju.
          </h2>
        </div>
        <p className="lead">
          Ne samo estetika — roletne, komarnici i garažna vrata značajno
          doprinose udobnosti, sigurnosti i funkcionalnosti prostora.
        </p>
      </div>

      {/* ROLETNE */}
      <div className="p-subsection">
        <div className="p-subhead">
          <h3 className="p-subhead__title">Roletne</h3>
          <p className="p-subhead__text">
            Zaštita od sunca i neželjenih pogleda uz bolju termo i zvučnu
            izolaciju.
          </p>
        </div>
        <div className="p-grid p-grid--2">
          {roletne.map((r) => (
            <article key={r.title} className="p-card">
              <div className="p-card__media">
                <img src={r.img} alt={r.title} loading="lazy" />
              </div>
              <div className="p-card__body">
                <h3 className="p-card__title">{r.title}</h3>
                <p className="p-card__text">{r.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* KOMARNICI */}
      <div className="p-subsection">
        <div className="p-subhead">
          <h3 className="p-subhead__title">Komarnici</h3>
          <p className="p-subhead__text">
            Diskretna i efikasna zaštita od insekata uz maksimalnu prozračnost.
          </p>
        </div>
        <div className="p-grid p-grid--3">
          {komarnici.map((k) => (
            <article key={k.title} className="p-card">
              <div className="p-card__media">
                <img src={k.img} alt={k.title} loading="lazy" />
              </div>
              <div className="p-card__body">
                <h3 className="p-card__title">{k.title}</h3>
                <p className="p-card__text">{k.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* GARAZNA */}
      <div className="p-subsection">
        <div className="p-subhead">
          <h3 className="p-subhead__title">Garažna vrata</h3>
          <p className="p-subhead__text">
            Sigurno i praktično rešenje — segmentna, rolo ili klizna, sa
            opcijom daljinskog upravljanja.
          </p>
        </div>
        <div className="p-featured">
          <div className="p-featured__media">
            <img src={garaznaVrata} alt="Garažna vrata" loading="lazy" />
          </div>
          <div>
            <span className="chip">Po projektu</span>
            <h3 className="p-featured__title">Praktično i sigurno.</h3>
            <p style={{ color: "var(--ink-500)", lineHeight: 1.65 }}>
              Naša vrata izrađena su od kvalitetnih materijala, sa raznim
              mogućnostima otvaranja i dodatnim sigurnosnim funkcijama. Biramo
              rešenje koje odgovara vašoj garaži — ne obrnuto.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accessories;
