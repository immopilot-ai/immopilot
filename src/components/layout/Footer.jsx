import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site" style={{ background: 'var(--rail)', color: '#94A3B8' }}>
      <div className="enveloppe py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-sm">
        <Link to="/" className="marque" style={{ color: '#fff' }} aria-label="ImmoPilot, accueil">
          <span className="marque-carre" aria-hidden="true">IP</span>
          <span className="marque-nom">ImmoPilot</span>
        </Link>
        <p>
          Clément Vierling · La Wantzenau (67) ·{' '}
          <a href="mailto:clement@immopilot-ia.fr" className="hover:text-white transition-colors">
            clement@immopilot-ia.fr
          </a>
        </p>
        <Link to="/mentions-legales" className="hover:text-white transition-colors">
          Mentions légales
        </Link>
      </div>
    </footer>
  )
}
