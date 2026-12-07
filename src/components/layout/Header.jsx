import { Link } from 'react-router-dom'

// Barre du haut au même style que l'outil de rapprochement : marque « IP », téléphone, contact.
export default function Header({ sombre = false }) {
  return (
    <header className={`site barre-site ${sombre ? 'barre-sombre' : ''}`}>
      <div className="enveloppe">
        <Link to="/" className="marque" aria-label="ImmoPilot, retour à l'accueil">
          <span className="marque-carre" aria-hidden="true">IP</span>
          <span>
            <span className="marque-nom block">ImmoPilot</span>
            <span className="marque-sous hidden sm:block">Agences indépendantes · Bas-Rhin</span>
          </span>
        </Link>
        <div className="barre-droite">
          <a href="tel:+33767504562" className={`btn btn-petit hidden sm:inline-flex ${sombre ? 'btn-fantome' : 'btn-clair'}`}>
            07 67 50 45 62
          </a>
          <a href="/#contact" className="btn btn-plein btn-petit">
            Me contacter
          </a>
        </div>
      </div>
    </header>
  )
}
