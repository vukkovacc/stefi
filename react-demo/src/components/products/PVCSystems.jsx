import { useState } from "react";
import mm70 from "../../assets/70mm.jpg";
import mm76 from "../../assets/76mm.jpg";
import mm88 from "../../assets/88mm.jpg";

const systems = [
  {
    id: "76",
    kicker: "Trocal 76",
    title: "76 mm sa srednjim zaptivanjem",
    img: mm76,
    desc: "Moderan 6-komorni sistem sa dubinom ugradnje 76 mm i srednjim zaptivanjem — balans energetske efikasnosti, izolacije i sigurnosti.",
    details: `Trocal 76 predstavlja savremen 6-komorni sistem sa dubinom ugradnje od 76 mm i srednjim zaptivanjem. Objedinjuje visok stepen energetske efikasnosti, zvučnu izolaciju i pouzdanu sigurnost. Fleksibilan izbor stakala, uključujući dvostruko i trostruko zastakljivanje.

Savremen izgled + široka ponuda boja i dekora omogućava usklađivanje sa različitim stilovima enterijera i eksterijera.`,
    features: [
      "Dubina ugradnje: 76 mm",
      "6-komorna tehnologija",
      "Poboljšana toplotna izolacija",
      "Dvostruko i trostruko staklo",
      "Visoka energetska efikasnost",
      "Zvučna izolacija do 47 dB",
      "Širok izbor dekora i boja",
      "Pouzdana sigurnost i stabilnost",
    ],
  },
  {
    id: "70",
    kicker: "Trocal 70 CL",
    title: "70 mm — klasik u 5 komora",
    img: mm70,
    desc: "Cenovno povoljan sistem za standardne zahteve. Petokomorna tehnologija i 70 mm dubina ugradnje za solidnu toplotnu zaštitu.",
    details: `Trocal 70 CL – 5 komora nudi proizvod sa viškom vrednosti. Koncipiran po aktuelnom stanju tehnike, pruža mnoge mogućnosti individualnog uređenja.

Petokomorna tehnologija i dubina ugradnje 70 mm osetno doprinose toplotnoj zaštiti. Osa od 13 mm pruža znatnu protivprovalnu zaštitu.

CL označava "classic" — sistem je širom sveta prodavan u milionima primeraka. Podržava dvostruka i trostruka stakla.`,
    features: [
      "Uf ≈ 1,3 W/(m²K)",
      "Zvučna izolacija do 45 dB",
      "Dubina ugradnje: 70 mm",
      "5-komorna tehnologija",
      "Sigurnost sa 13 mm osom",
      "Klasičan dizajn",
      "Širok izbor dekora drveta i boja",
      "Poboljšana statika",
    ],
  },
  {
    id: "88",
    kicker: "Trocal 88",
    title: "88 mm — pasivna kuća standard",
    img: mm88,
    desc: "Premium 7-komorni sistem sa naprednim izolacionim svojstvima. Dovoljan za standarde pasivnih kuća.",
    details: `Velike površine prozora, elegantan dizajn, visok stepen zvučne i toplotne izolacije i izvanredna sigurnost — TROCAL 88 ispunjava sadašnje i buduće zahteve.

Dubina ugradnje 88 mm sa 7 komora omogućava ugradnju trostrukih i sigurnosnih stakala do 56 mm. Odlične vrednosti zvučne izolacije i maksimalni komfor.

U standardnoj izradi dostiže Uf = 0,95 W/(m²K), a sa dodatnim termo-ulošcima čak 0,88 W/(m²K) — dovoljno za pasivne kuće.`,
    features: [
      "Dubina ugradnje: 88 mm",
      "7-komorna tehnologija",
      "Uf do 0,95 W/(m²K) (0,88 sa termo-ulošcima)",
      "Ispunjava zahteve pasivnih kuća",
      "Trostruko/sigurnosno staklo do 56 mm",
      "Vrhunska zvučna izolacija",
      "Izvanredna protivprovalna zaštita",
      "Bogata paleta boja i dekora",
    ],
  },
];

const PVCSystems = () => {
  const [selectedId, setSelectedId] = useState("76");
  const selected = systems.find((s) => s.id === selectedId);

  return (
    <div>
      <div className="p-section-head">
        <div>
          <span className="eyebrow">PVC sistemi</span>
          <h2 className="section-title mt-2">
            Trocal profili — tri visine, jedan standard.
          </h2>
        </div>
        <p className="lead">
          Nudimo Trocal 70, 76 i 88 mm — od klasičnog izbora do sistema za
          pasivne kuće. Odaberite dubinu, mi savetujemo ostalo.
        </p>
      </div>

      <div className="p-grid p-grid--3">
        {systems.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`p-card ${
              selectedId === s.id ? "is-selected" : ""
            }`}
            style={{
              textAlign: "left",
              cursor: "pointer",
              padding: 0,
              borderColor: selectedId === s.id ? "var(--brand-500)" : undefined,
            }}
          >
            <div className="p-card__media">
              <img src={s.img} alt={s.title} loading="lazy" />
            </div>
            <div className="p-card__body">
              <span className="p-card__kicker">{s.kicker}</span>
              <h3 className="p-card__title">{s.title}</h3>
              <p className="p-card__text">{s.desc}</p>
              <div className="p-card__actions">
                <span
                  className={
                    selectedId === s.id ? "btn-brand btn-sm-pill" : "btn-brand-outline btn-sm-pill"
                  }
                >
                  {selectedId === s.id ? "Prikazano ispod" : "Prikaži detalje"}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="p-detail" style={{ margin: "3rem clamp(1rem, 3vw, 2.5rem) 0" }}>
          <div className="p-detail__media">
            <img src={selected.img} alt={selected.title} />
          </div>
          <div>
            <span className="p-card__kicker">{selected.kicker}</span>
            <h3 className="p-detail__title">{selected.title}</h3>
            <p className="p-detail__text">{selected.details}</p>
            <div>
              <div className="p-detail__features-title">Ključne karakteristike</div>
              <ul className="p-detail__features">
                {selected.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PVCSystems;
