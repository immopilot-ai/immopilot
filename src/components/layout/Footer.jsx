import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-encre text-blanc/60">
      <div className="conteneur py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <Link to="/" aria-label="ImmoPilot, accueil">
          <img src="/logo-clair.png" alt="ImmoPilot" className="h-6 w-auto" />
        </Link>
        <p className="font-corps text-sm">
          Clément Vierling · La Wantzenau (67) ·{' '}
          <a href="mailto:clement@immopilot-ia.fr" className="hover:text-blanc transition-colors">
            clement@immopilot-ia.fr
          </a>
        </p>
        <Link to="/mentions-legales" className="font-corps text-sm hover:text-blanc transition-colors">
          Mentions légales
        </Link>
      </div>
    </footer>
  )
}
