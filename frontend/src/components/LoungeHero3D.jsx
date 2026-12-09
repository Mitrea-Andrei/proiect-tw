import { useRef } from "react";
import styles from "./LoungeHero3D.module.css";

export default function LoungeHero3D({ totalPreparate = 0, activePreparate = 0 }) {
  const cardRef = useRef(null);

  function handleMouseMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "rotateX(0deg) rotateY(0deg)";
  }

  return (
    <div className={styles.stage}>
      <div
        ref={cardRef}
        className={styles.card3d}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className={styles.chandelierGlow} aria-hidden="true" />
        <div className={styles.textLayer}>
          <span className={styles.kicker}>Lord Lounge • Colecție Culinară</span>
          <h1 className={styles.heading}>Gestiune Meniu &amp; Preparate</h1>
          <p className={styles.sub}>
            Atmosferă de salon clasic: {totalPreparate} preparate în meniu,{" "}
            {activePreparate} disponibile acum pentru servire.
          </p>
        </div>

        <div className={styles.chandelier3d} aria-hidden="true">
          <div className={styles.ringOuter} />
          <div className={styles.ringInner} />
          <div className={styles.crystalCore} />
        </div>
      </div>
    </div>
  );
}