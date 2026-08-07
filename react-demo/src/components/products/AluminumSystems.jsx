import { FileEarmarkPdfFill } from "react-bootstrap-icons";
import alt77 from "../../assets/altermo.webp";
import akord from "../../assets/acordion.webp";
import ssi from "../../assets/ssi128.webp";
import alh from "../../assets/alh.webp";

const items = [
  {
    kicker: "Sa termo prekidom",
    title: "AL Termo",
    img: alt77,
    desc: "Konstrukcija sa termo prekidom — vrhunska izolacija i stabilnost.",
    link: "https://www.proal.rs/ws/media-library/169ae1c739c640689d2d864fefc8d559/alt-77-karalog-24.pdf",
  },
  {
    kicker: "Za veće otvore",
    title: "Akordion",
    img: akord,
    desc: "Fleksibilna aluminijumska konstrukcija pogodna za veće otvore i harmonika-vrata.",
    link: "https://www.proal.rs/ws/media-library/9cd44ea6d44f4a51a5d03ad1f37dd102/kds-55-akordion-katalog.pdf",
  },
  {
    kicker: "Podizno-klizni",
    title: "SSi 128",
    img: ssi,
    desc: "Sistem sa termo prekidom idealan za energetski efikasne objekte.",
    link: "https://www.proal.rs/ws/media-library/ed76453302d9438ea698d985791d30d0/ssi-128-podizno-klizni.pdf",
  },
  {
    kicker: "Bez termo prekida",
    title: "AL Hladni",
    img: alh,
    desc: "Za unutrašnje pregrade i objekte gde izolacija nije prioritet.",
    link: "https://www.proal.rs/ws/media-library/f780b8a25ade4702b203d7d84420df14/alh-62.pdf",
  },//useless commentar delete later
];

const AluminumSystems = () => {
  return (
    <div>
      <div className="p-section-head">
        <div>
          <span className="eyebrow">Aluminijumski sistemi</span>
          <h2 className="section-title mt-2">
            Od pregrada do velikih staklenih zidova.
          </h2>
        </div>
        <p className="lead">
          Čvrstoća, dugotrajnost i moderan dizajn. U ponudi konstrukcije sa i
          bez termo prekida — sve sa PDF katalogom za detaljne dimenzije.
        </p>
      </div>

      <div className="p-grid p-grid--4">
        {items.map((it) => (
          <article key={it.title} className="p-card">
            <div className="p-card__media">
              <img src={it.img} alt={it.title} loading="lazy" />
            </div>
            <div className="p-card__body">
              <span className="p-card__kicker">{it.kicker}</span>
              <h3 className="p-card__title">{it.title}</h3>
              <p className="p-card__text">{it.desc}</p>
              <div className="p-card__actions">
                <a
                  href={it.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-brand-outline btn-sm-pill"
                >
                  <FileEarmarkPdfFill /> PDF katalog
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default AluminumSystems;
