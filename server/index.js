// Serveur backend Express.
// Expose une API REST consommée par le frontend React.
//
// Endpoints:
//   FILIERES  -> GET/POST/PUT/DELETE  /api/filieres[/:id]
//   ETUDIANTS -> GET/POST/PUT/DELETE  /api/etudiants[/:id]
//
// Lancer avec :  npm run server   (puis npm run dev dans un autre terminal)
import express from "express";
import cors from "cors";
import { db } from "./db.js";

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors()); // autorise les requêtes depuis le frontend (Vite :5173)
app.use(express.json()); // permet de lire req.body en JSON

// =====================================================================
//  FILIERES
// =====================================================================

// Lire toutes les filières
app.get("/api/filieres", (req, res) => {
  const filieres = db.prepare("SELECT * FROM filieres ORDER BY nom").all();
  res.json(filieres);
});

// Créer une filière
app.post("/api/filieres", (req, res) => {
  const { nom } = req.body;
  if (!nom || !nom.trim()) {
    return res.status(400).json({ error: "Le nom de la filière est obligatoire" });
  }
  try {
    const info = db.prepare("INSERT INTO filieres (nom) VALUES (?)").run(nom.trim());
    res.status(201).json({ id: info.lastInsertRowid, nom: nom.trim() });
  } catch (e) {
    // "nom" est UNIQUE : si on tente un doublon, SQLite lève une erreur.
    res.status(400).json({ error: "Cette filière existe déjà" });
  }
});

// Modifier une filière
app.put("/api/filieres/:id", (req, res) => {
  const { nom } = req.body;
  const info = db.prepare("UPDATE filieres SET nom = ? WHERE id = ?").run(nom, req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: "Filière introuvable" });
  res.json({ id: Number(req.params.id), nom });
});

// Supprimer une filière
app.delete("/api/filieres/:id", (req, res) => {
  const info = db.prepare("DELETE FROM filieres WHERE id = ?").run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: "Filière introuvable" });
  res.json({ message: "Filière supprimée" });
});

// =====================================================================
//  ETUDIANTS
// =====================================================================

// Lire tous les étudiants.
// On fait un LEFT JOIN pour récupérer le NOM de la filière (et pas juste son id),
// car un étudiant peut ne pas avoir de filière (d'où le LEFT).
app.get("/api/etudiants", (req, res) => {
  const etudiants = db
    .prepare(`
      SELECT e.id, e.nom, e.prenom, e.detail,
             e.filiere_id, f.nom AS filiere_nom
      FROM etudiants e
      LEFT JOIN filieres f ON f.id = e.filiere_id
      ORDER BY e.id
    `)
    .all();
  res.json(etudiants);
});

// Créer un étudiant
app.post("/api/etudiants", (req, res) => {
  const { nom, prenom, filiere_id, detail } = req.body;
  if (!nom?.trim() || !prenom?.trim()) {
    return res.status(400).json({ error: "Le nom et le prénom sont obligatoires" });
  }
  // filiere_id peut être null (étudiant sans filière) ou une chaîne vide
  const fId = filiere_id ? Number(filiere_id) : null;
  const info = db
    .prepare(
      "INSERT INTO etudiants (nom, prenom, filiere_id, detail) VALUES (?, ?, ?, ?)",
    )
    .run(nom.trim(), prenom.trim(), fId, detail?.trim() || null);
  res.status(201).json({ id: info.lastInsertRowid });
});

// Modifier un étudiant
app.put("/api/etudiants/:id", (req, res) => {
  const { nom, prenom, filiere_id, detail } = req.body;
  const fId = filiere_id ? Number(filiere_id) : null;
  const info = db
    .prepare(
      "UPDATE etudiants SET nom = ?, prenom = ?, filiere_id = ?, detail = ? WHERE id = ?",
    )
    .run(nom.trim(), prenom.trim(), fId, detail?.trim() || null, req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: "Étudiant introuvable" });
  res.json({ message: "Étudiant modifié" });
});

// Supprimer un étudiant
app.delete("/api/etudiants/:id", (req, res) => {
  const info = db.prepare("DELETE FROM etudiants WHERE id = ?").run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: "Étudiant introuvable" });
  res.json({ message: "Étudiant supprimé" });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`✅ Backend démarré sur http://localhost:${PORT}`);
});
