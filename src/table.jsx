import { useState } from "react";

/**
 * Tableau d'affichage des étudiants + actions CRUD (Read détaillé, Update, Delete).
 *
 * Props :
 *   - personnes : tableau des étudiants (du backend)
 *   - filieres   : tableau des filières (pour le <select> d'édition)
 *   - onModifie  : callback après une modification réussie
 *   - onSupprime : callback après une suppression réussie
 */
function Tab({ personnes, filieres, onModifie, onSupprime }) {
  // Une seule modale, dont le "mode" détermine ce qu'elle affiche :
  //   - "detail" -> consultation en lecture seule
  //   - "edit"   -> formulaire de modification
  const [mode, setMode] = useState(null); // null | "detail" | "edit"
  const [courant, setCourant] = useState(null); // étudiant actuellement affiché/édité

  // Champs du formulaire d'édition
  const [editNom, setEditNom] = useState("");
  const [editPrenom, setEditPrenom] = useState("");
  const [editFiliereId, setEditFiliereId] = useState("");
  const [editDetail, setEditDetail] = useState("");

  // --- Ouverture des modales ----------------------------------------
  const ouvrirDetail = (personne) => {
    setCourant(personne);
    setMode("detail");
  };

  const ouvrirEdition = (personne) => {
    // On pré-remplit les champs avec les valeurs actuelles de l'étudiant
    setCourant(personne);
    setEditNom(personne.nom);
    setEditPrenom(personne.prenom);
    setEditFiliereId(personne.filiere_id ?? "");
    setEditDetail(personne.detail ?? "");
    setMode("edit");
  };

  const fermer = () => {
    setMode(null);
    setCourant(null);
  };

  // --- Soumission du formulaire d'édition (PUT /api/etudiants/:id) ---
  const enregistrerEdition = async (e) => {
    e.preventDefault();
    if (!editNom.trim() || !editPrenom.trim()) return;

    const reponse = await fetch(`/api/etudiants/${courant.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nom: editNom,
        prenom: editPrenom,
        filiere_id: editFiliereId || null,
        detail: editDetail,
      }),
    });

    if (reponse.ok) {
      fermer();
      onModifie(); // demande au parent de recharger la liste
    }
  };

  // --- Suppression (DELETE /api/etudiants/:id) -----------------------
  const supprimer = async (personne) => {
    // Petite confirmation pour éviter les suppressions accidentelles
    const ok = window.confirm(
      `Supprimer l'étudiant ${personne.prenom} ${personne.nom} ?`,
    );
    if (!ok) return;

    const reponse = await fetch(`/api/etudiants/${personne.id}`, {
      method: "DELETE",
    });

    if (reponse.ok) {
      onSupprime();
    }
  };

  return (
    <div className="table-container">
      <h2>Étudiants enregistrés</h2>

      {personnes.length === 0 ? (
        <p className="empty-message">Aucun étudiant pour le moment.</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Filière</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {personnes.map((personne) => (
              <tr key={personne.id}>
                <td>{personne.id}</td>
                <td>{personne.nom}</td>
                <td>{personne.prenom}</td>
                {/* filiere_nom vient du JOIN côté backend */}
                <td>{personne.filiere_nom || "—"}</td>
                <td>
                  <button
                    className="btn btn-detail"
                    onClick={() => ouvrirDetail(personne)}
                  >
                    Détail
                  </button>
                  <button
                    className="btn btn-edit"
                    onClick={() => ouvrirEdition(personne)}
                  >
                    Modifier
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => supprimer(personne)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ----------------------- MODALE ----------------------- */}
      {/* On n'affiche la modale que si "mode" est défini. */}
      {mode && courant && (
        <div className="modal-overlay" onClick={fermer}>
          {/* stopPropagation empêche le clic à l'intérieur de fermer la modale */}
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={fermer}>
              &times;
            </button>

            {/* ----- Mode consultation (Read détaillé) ----- */}
            {mode === "detail" && (
              <>
                <h3>
                  Détail de {courant.prenom} {courant.nom}
                </h3>
                <p>
                  <strong>ID :</strong> {courant.id}
                </p>
                <p>
                  <strong>Nom :</strong> {courant.nom}
                </p>
                <p>
                  <strong>Prénom :</strong> {courant.prenom}
                </p>
                <p>
                  <strong>Filière :</strong> {courant.filiere_nom || "—"}
                </p>
                <p>
                  <strong>Détail :</strong>{" "}
                  {courant.detail || "aucun détail renseigné"}
                </p>
              </>
            )}

            {/* ----- Mode édition (Update) ----- */}
            {mode === "edit" && (
              <form onSubmit={enregistrerEdition} className="edit-form">
                <h3>Modifier l'étudiant</h3>
                <div className="form-group">
                  <label>
                    Nom:{" "}
                    <input
                      value={editNom}
                      onChange={(e) => setEditNom(e.target.value)}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Prénom:{" "}
                    <input
                      value={editPrenom}
                      onChange={(e) => setEditPrenom(e.target.value)}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Filière:{" "}
                    <select
                      value={editFiliereId}
                      onChange={(e) => setEditFiliereId(e.target.value)}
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
                      value={editDetail}
                      onChange={(e) => setEditDetail(e.target.value)}
                    />
                  </label>
                </div>
                <div className="edit-actions">
                  <button type="submit" className="btn btn-add">
                    Enregistrer
                  </button>
                  <button type="button" className="btn btn-cancel" onClick={fermer}>
                    Annuler
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Tab;
