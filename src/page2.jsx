import FormulaireTableau from "./formulaire";
import { useState, useEffect, useCallback } from "react";
import "./tabStyle.css";
import Tab from "./table";
import Header from "./Header";

/**
 * Composant racine du TP.
 *
 * Il est responsable de la donnée : il interroge le backend et conserve
 * les listes (étudiants + filières) dans son state, puis les transmet
 * aux composants enfants (Formulaire + Tableau).
 *
 * Après chaque opération (ajout / modification / suppression), on appelle
 * refresh() pour recharger la liste depuis le backend : c'est lui qui
 * reste la "source de vérité".
 */
function Pagetwo() {
  const [etudiants, setEtudiants] = useState([]);
  const [filieres, setFilieres] = useState([]);

  // Recharge les étudiants depuis le backend
  const chargerEtudiants = useCallback(async () => {
    const res = await fetch("/api/etudiants");
    const data = await res.json();
    setEtudiants(data);
  }, []);

  // Recharge les filières depuis le backend
  const chargerFilieres = useCallback(async () => {
    const res = await fetch("/api/filieres");
    const data = await res.json();
    setFilieres(data);
  }, []);

  // Au montage du composant : on charge tout une fois.
  useEffect(() => {
    chargerEtudiants();
    chargerFilieres();
  }, [chargerEtudiants, chargerFilieres]);

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        {/* Le formulaire a besoin des filières pour le <select>.
            onAjoute rafraîchit la liste après un ajout réussi. */}
        <FormulaireTableau filieres={filieres} onAjoute={chargerEtudiants} />

        {/* Le tableau reçoit la liste + les filières (pour l'édition)
            et un callback pour se rafraîchir après CUD. */}
        <Tab
          personnes={etudiants}
          filieres={filieres}
          onModifie={chargerEtudiants}
          onSupprime={chargerEtudiants}
        />
      </main>
    </div>
  );
}

export default Pagetwo;
