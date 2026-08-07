import { ShieldCheck } from "react-bootstrap-icons";
import klizni from "../../assets/klizni.jpg";

const advantages = [
  {
    label: "Komfor",
    text: "Komfor uz minimalno održavanje — lagano i sigurno otvaranje velikih vrata bez napora.",
  },
  {
    label: "Kvalitet",
    text: "Postojana kvaliteta — četkice za čišćenje održavaju točkiće i produžuju vek trajanja.",
  },
  {
    label: "Sigurnost",
    text: "Integrisana sigurnost — dodatna protivprovalna zaštita i bezbrižno provetravanje.",
  },
];

const SlidingSystems = () => {
  return (
    <div>
      <div className="p-section-head">
        <div>
          <span className="eyebrow">Klizni sistemi</span>
          <h2 className="section-title mt-2">
            Velike površine, mali napor.
          </h2>
        </div>
        <p className="lead">
          Klizna vrata i prozori za velike otvore — praktičnost kliznog sistema
          uz izolaciju koju očekujete od standardnih prozora.
        </p>
      </div>

      <div className="p-featured">
        <div className="p-featured__media">
          <img src={klizni} alt="MACO Move SK klizni sistem" loading="lazy" />
        </div>
        <div>
          <span className="chip">
            <ShieldCheck /> MACO Move SK
          </span>
          <h3 className="p-featured__title">
            Sa sigurnošću veći komfor.
          </h3>
          <p style={{ color: "var(--ink-500)", lineHeight: 1.65, marginBottom: "1rem" }}>
            Klizno-otklopni sistem koji kombinuje praktičnost kliznih vrata i
            odličnu izolaciju. Idealno rešenje za terase i balkone.
          </p>
          <p style={{ color: "var(--ink-500)", lineHeight: 1.65 }}>
            Realizacija visokih kliznih elemenata do <b>200 kg</b> od PVC-a,
            drveta ili aluminijuma, uz sigurnost i pouzdanu protivprovalnu
            zaštitu.
          </p>

          <ul className="p-featured__list">
            {advantages.map((a) => (
              <li key={a.label}>
                <b>{a.label}</b> — {a.text.replace(`${a.label} — `, "")}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SlidingSystems;
