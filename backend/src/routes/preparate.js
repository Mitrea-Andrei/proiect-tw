import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaPreparat } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

// JOIN cu categorii, ca răspunsul să conțină și numele categoriei
const SELECT_PREPARAT = `
  SELECT p.id, p.titlu, p.gata, p.prioritate, p.categorie_id,
         c.nume AS categorie_nume, p.created_at
  FROM preparate p
  LEFT JOIN categorii c ON c.id = p.categorie_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1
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

// Validează :id și încarcă elementul, sau răspunde cu 400 / 404
async function loadPreparat(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return null;
  }
  const preparat = await getPreparat(id, req.user.id);
  if (!preparat) {
    res.status(404).json({ error: "Preparatul nu există" });
    return null;
  }
  return preparat;
}

// GET /preparate
router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    `${SELECT_PREPARAT} WHERE p.user_id = ? ORDER BY p.gata ASC, p.created_at DESC, p.id DESC`,
    [req.user.id]
  );
  res.json(rows.map(mapPreparat));
});

// GET /preparate/:id
router.get("/:id", async (req, res) => {
  const preparat = await loadPreparat(req, res);
  if (preparat) res.json(preparat);
});

// POST /preparate
router.post("/", async (req, res) => {
  const { erori, date } = valideazaPreparat(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
  const [result] = await pool.query(
    `INSERT INTO preparate (user_id, categorie_id, titlu, gata, prioritate)
     VALUES (?, ?, ?, ?, ?)`,
    [req.user.id, date.categorie_id, date.titlu, date.gata, date.prioritate]
  );
  res.status(201).json(await getPreparat(result.insertId, req.user.id));
});

// PATCH /preparate/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
  const preparat = await loadPreparat(req, res);
  if (!preparat) return;

  const { erori, date } = valideazaPreparat(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const coloane = Object.keys(date); // doar câmpurile acceptate de valideazaPreparat
  if (coloane.length === 0) {
    return res.status(400).json({ error: "Nimic de actualizat" });
  }

  const set = coloane.map((col) => `${col} = ?`).join(", ");
  await pool.query(
    `UPDATE preparate SET ${set} WHERE id = ? AND user_id = ?`,
    [...coloane.map((col) => date[col]), preparat.id, req.user.id]
  );
  res.json(await getPreparat(preparat.id, req.user.id));
});

// DELETE /preparate/:id
router.delete("/:id", async (req, res) => {
  const preparat = await loadPreparat(req, res);
  if (!preparat) return;

  await pool.query("DELETE FROM preparate WHERE id = ? AND user_id = ?", [
    preparat.id,
    req.user.id,
  ]);
  res.status(204).end();
});

export default router;