import "./tabStyle.css";

/**
 * Barre du haut de l'application.
 * Contient un logo (emoji) + le titre. Simple et fixe en haut de page.
 */
function Header() {
  return (
    <header className="app-header">
      <span className="app-logo">🎓</span>
      <h1 className="app-title">Gestion des Étudiants</h1>
    </header>
  );
}

export default Header;
