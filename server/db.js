// Connexion à la base de données SQLite.
// better-sqlite3 est synchrone et simple à utiliser : pas de promises/async.
// La base est stockée dans un simple fichier "database.db" (créé automatiquement).
import Database from "better-sqlite3";
import { fileURLToPath } from "url";
import path from "path";

// On resolve le chemin du fichier .db par rapport à ce fichier,
// peu importe le dossier depuis lequel on lance le serveur.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "database.db");

export const db = new Database(dbPath);
// Active le support des clés étrangères (désactivé par défaut sous SQLite).
db.pragma("journal_mode = WAL");

// --- Création du schéma ----------------------------------------------
// On crée les tables SI ELLES N'EXISTENT PAS ENCORE.
// 1) table "filieres" : une filière = un id + un nom (ex: Informatique)
db.exec(`
  CREATE TABLE IF NOT EXISTS filieres (
    id  INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL UNIQUE
  );
`);

// 2) table "etudiants" : chaque étudiant est rattaché à UNE filière.
//    filiere_id est une CLE ETRANGERE qui pointe vers filieres.id.
db.exec(`
  CREATE TABLE IF NOT EXISTS etudiants (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    nom        TEXT NOT NULL,
    prenom     TEXT NOT NULL,
    filiere_id INTEGER,
    detail     TEXT,
    FOREIGN KEY (filiere_id) REFERENCES filieres(id) ON DELETE SET NULL
  );
`);

// --- Données de départ (seed) ----------------------------------------
// On insère quelques filières uniquement si la table est vide,
// pour que le menu déroulant du formulaire ne soit pas vide au 1er lancement.
const countFiliere = db.prepare("SELECT COUNT(*) as n FROM filieres").get();
if (countFiliere.n === 0) {
  const insert = db.prepare("INSERT INTO filieres (nom) VALUES (?)");
  insert.run("Informatique");
  insert.run("Génie Civil");
  insert.run("Gestion");
}

export default db;
