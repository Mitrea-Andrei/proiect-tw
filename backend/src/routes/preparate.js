import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaPreparat } from "../validation.js";

const router = Router();

const DEMO_USER_ID = 1;

const SELECT_PREPARAT = `
  SELECT p.id, p.titlu, p.gata, p.prioritate, p.categorie_id,
         c.nume AS categorie_nume, p.created_at
  FROM preparate p
  LEFT JOIN categorii c ON c.id = p.categorie_id
`;

function mapPreparat(row) {
  return { ...row, gata: Boolean(row.gata) };
}

async function getPreparat(id, userId) {
  const [rows] = await pool.query(
    `${SELECT_PREPARAT} WHERE p.id = ? AND p.user_id = ?`,
    [id, userId]
  );
  return rows.length ? mapPreparat(rows[0]) : null;
}

async function loadPreparat(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const preparat = await getPreparat(id, DEMO_USER_ID);
  if (!preparat) {
    res.status(404).json({ error: "Preparatul nu există" });
    return null;
  }
  return preparat;
}

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_PREPARAT} WHERE p.user_id = ? ORDER BY p.gata ASC, p.created_at DESC, p.id DESC`,
    [DEMO_USER_ID]
  );
  res.json(rows.map(mapPreparat));
});

router.get("/:id", async (req, res) => {
  const preparat = await loadPreparat(req, res);
  if (preparat) res.json(preparat);
});

router.post("/", async (req, res) => {
  const { erori, date } = valideazaPreparat(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const [result] = await pool.query(
    `INSERT INTO preparate (user_id, categorie_id, titlu, gata, prioritate)
     VALUES (?, ?, ?, ?, ?)`,
    [DEMO_USER_ID, date.categorie_id, date.titlu, date.gata, date.prioritate]
  );
  res.status(201).json(await getPreparat(result.insertId, DEMO_USER_ID));
});

router.patch("/:id", async (req, res) => {
  const preparat = await loadPreparat(req, res);
  if (!preparat) return;

  const { erori, date } = valideazaPreparat(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const coloane = Object.keys(date);
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE preparate SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), preparat.id, DEMO_USER_ID]
  );
  res.json(await getPreparat(preparat.id, DEMO_USER_ID));
});

router.delete("/:id", async (req, res) => {
  const preparat = await loadPreparat(req, res);
  if (!preparat) return;
  await pool.query("DELETE FROM preparate WHERE id = ? AND user_id = ?", [
    preparat.id,
    DEMO_USER_ID,
  ]);
  res.status(204).end();
});

export default router;