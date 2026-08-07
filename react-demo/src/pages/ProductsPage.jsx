import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../components/Reveal";
import PVCSystems from "../components/products/PVCSystems";
import AluminumSystems from "../components/products/AluminumSystems";
import Panels from "../components/products/Panels";
import SlidingSystems from "../components/products/SlidingSystems";
import Accessories from "../components/products/Accessories";
import "./ProductsPage.css";

const tabs = [
  { key: "pvc", label: "PVC sistemi", Component: PVCSystems },
  { key: "aluminum", label: "Aluminijum", Component: AluminumSystems },
  { key: "panels", label: "Paneli", Component: Panels },
  { key: "sliding", label: "Klizni sistemi", Component: SlidingSystems },
  { key: "accessories", label: "Roletne i dodaci", Component: Accessories },
];

const ProductsPage = () => {
  const [active, setActive] = useState("pvc");
  const Active = tabs.find((t) => t.key === active)?.Component || PVCSystems;

  return (
    <div className="products">
      {/* HERO */}
      <section className="products-hero">
        <div className="products-hero__inner">
          <Reveal>
            <span className="eyebrow">Proizvodi</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="hero-display products-hero__title">
              Pet kategorija. <br />
              <em>Za svaki otvor.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="products-hero__lead">
              Od PVC prozora do aluminijumskih kliznih sistema, panela i
              roletni — sve iz jedne kuće, sa sopstvenom ugradnjom.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TABS */}
      <div className="products-tabs-wrap">
        <div className="products-tabs">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActive(t.key)}
              className={`products-tab ${active === t.key ? "is-active" : ""}`}
              aria-pressed={active === t.key}
            >
              {t.label}
              {active === t.key && (
                <motion.span
                  layoutId="products-tab-underline"
                  className="products-tab__underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <section className="products-content">
        <div className="container-fluid" style={{ maxWidth: 1400 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Active />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
