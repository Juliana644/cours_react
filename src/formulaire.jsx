import { useState } from "react";
import "./tabStyle.css";

/**
 * Formulaire d'ajout d'un étudiant.
 *
 * Props :
 *   - filieres : tableau des filières (venues du backend) -> alimente le <select>
 *   - onAjoute : callback appelé après un ajout réussi (pour rafraîchir la liste)
 *
 * On ne stocke plus la liste des étudiants ici : c'est le backend qui est
 * la "source de vérité". Le composant ne fait qu'envoyer un POST.
 */
function FormulaireTableau({ filieres, onAjoute }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [filiereId, setFiliereId] = useState("");
  const [personnalDetail, setPersonnalDetail] = useState("");
  const [erreur, setErreur] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- Validation côté formulaire ---
    if (!nom.trim() || !prenom.trim()) {
      setErreur("Le nom et le prénom sont obligatoires");
      return;
    }

    // --- Envoi vers le backend (POST /api/etudiants) ---
    const reponse = await fetch("/api/etudiants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nom,
        prenom,
        filiere_id: filiereId || null,
        detail: personnalDetail,
      }),
    });

    if (!reponse.ok) {
      const data = await reponse.json().catch(() => ({}));
      setErreur(data.error || "Erreur lors de l'ajout");
      return;
    }

    // --- Succès : on vide le formulaire et on prévient le parent ---
    setNom("");
    setPrenom("");
    setFiliereId("");
    setPersonnalDetail("");
    setErreur("");
    onAjoute();
  };

  return (
    <div className="form-container">
      <form className="person-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>
            Nom:{" "}
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="ALI"
            />
          </label>
        </div>
        <div className="form-group">
          <label>
            Prénom:{" "}
            <input
              type="text"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              placeholder="Gire"
            />
          </label>
        </div>

        {/* La filière n'est plus un texte libre mais un menu déroulant
            alimenté par la table "filieres" du backend (clé étrangère). */}
        <div className="form-group">
          <label>
            Filière:{" "}
            <select
              value={filiereId}
              onChange={(e) => setFiliereId(e.target.value)}
            >
              <option value="">-- Aucune --</option>
              {filieres.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.nom}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="form-group">
          <label>
            Détail:{" "}
            <input
              type="text"
              value={personnalDetail}
              onChange={(e) => setPersonnalDetail(e.target.value)}
              placeholder="détail (facultatif)"
            />
          </label>
        </div>

        <button type="submit" className="btn btn-add">
          Ajouter
        </button>
        {erreur && <p className="error-message">{erreur}</p>}
      </form>
    </div>
  );
}

export default FormulaireTableau;
