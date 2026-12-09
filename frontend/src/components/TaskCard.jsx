import { useRef } from "react";
import { Link } from "react-router-dom";
import { ETICHETE_PRIORITATE } from "../constants.js";
import styles from "./TaskCard.module.css";

export default function TaskCard({ task, onToggle, onDelete }) {
  const cardRef = useRef(null);

  function handleMouseMove(e) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 7;
    const rotateX = (0.5 - y / rect.height) * 7;

    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`;
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
  }

  return (
    <li
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={task.gata ? `${styles.card} ${styles.done}` : styles.card}
      data-testid="item"
      data-id={task.id}
    >
      <div className={styles.spotlight} aria-hidden="true" />
      <div className={styles.main}>
        <input
          type="checkbox"
          checked={task.gata}
          onChange={() => onToggle(task.id)}
          aria-label={`Marchează ${task.titlu}`}
          data-testid="item-toggle"
        />
        <div>
          <Link
            to={`/preparate/${task.id}`}
            className={styles.title}
            data-testid="item-link"
          >
            {task.titlu}
          </Link>
          <div className={styles.meta}>
            <span className={`badge badge-${task.prioritate}`}>
              Prioritate {ETICHETE_PRIORITATE[task.prioritate]}
            </span>
            {task.categorie_nume && (
              <span className={styles.categorie}>{task.categorie_nume}</span>
            )}
          </div>
        </div>
      </div>
      <button
        className="btn-danger"
        onClick={() => onDelete(task.id)}
        aria-label={`Șterge ${task.titlu}`}
        data-testid="item-delete"
      >
        Șterge
      </button>
    </li>
  );
}