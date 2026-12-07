import { Router } from "express";
import { parseId, valideazaPreparat } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se resetează la repornire (Etapa 10 le mută în MariaDB)
let preparate = [
  { id: 1, titlu: "Pizza Margherita", gata: false, prioritate: "mare" },
  { id: 2, titlu: "Paste Carbonara", gata: true, prioritate: "medie" },
  { id: 3, titlu: "Papanași cu smântână și dulceață", gata: false, prioritate: "mica" },
];
let nextId = 4;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = preparate.findIndex((p) => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Preparatul nu există" });
    return -1;
  }
  return index;
}

// GET /preparate
router.get("/", (req, res) => {
  res.json(preparate);
});

// GET /preparate/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(preparate[index]);
});

// POST /preparate
router.post("/", (req, res) => {
  const { erori, date } = valideazaPreparat(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const preparat = { id: nextId++, ...date };
  preparate.push(preparat);
  res.status(201).json(preparat);
});

// PATCH /preparate/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaPreparat(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  preparate[index] = { ...preparate[index], ...date };
  res.json(preparate[index]);
});

// DELETE /preparate/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  preparate.splice(index, 1);
  res.status(204).end();
});

export default router;