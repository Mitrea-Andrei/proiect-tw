import { useEffect, useState } from "react";
import TaskList from "../components/TaskList.jsx";
import TaskForm from "../components/TaskForm.jsx";
import LoungeHero3D from "../components/LoungeHero3D.jsx";
import {
  createPreparat,
  deletePreparat,
  fetchCategorii,
  fetchPreparate,
  updatePreparat,
} from "../api.js";
import styles from "./TaskuriPage.module.css";

export default function TaskuriPage() {
  const [taskuri, setTaskuri] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [datePreparate, dateCategorii] = await Promise.all([
          fetchPreparate(),
          fetchCategorii(),
        ]);
        if (!ignore) {
          setTaskuri(datePreparate);
          setCategorii(dateCategorii);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(preparat) {
    const creat = await createPreparat(preparat);
    setTaskuri((prev) => [creat, ...prev]);
  }

  async function handleToggle(id) {
    const task = taskuri.find((t) => t.id === id);
    try {
      const actualizat = await updatePreparat(id, { gata: !task.gata });
      setTaskuri((prev) => prev.map((t) => (t.id === id ? actualizat : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deletePreparat(id);
      setTaskuri((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const active = taskuri.filter((t) => !t.gata).length;

  return (
    <>
      <LoungeHero3D totalPreparate={taskuri.length} activePreparate={active} />

      <div className={styles.grid}>
        <section className="panel">
          <h2>Adaugă preparat</h2>
          <TaskForm categorii={categorii} onSubmit={handleAdd} />
        </section>

        <section className="panel">
          <h2>Preparatele mele</h2>
          <p className={styles.summary}>
            {taskuri.length} preparate, dintre care {active} active
          </p>
          {loading && (
            <p className="info" data-testid="loading">
              Se încarcă...
            </p>
          )}
          {error && (
            <p className="error" data-testid="error">
              {error}
            </p>
          )}
          {!loading && (
            <TaskList
              taskuri={taskuri}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>
    </>
  );
}