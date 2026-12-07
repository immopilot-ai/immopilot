import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site pied" style={{ background: 'var(--encre)', color: 'rgba(255,255,255,.7)' }}>
      <div className="enveloppe py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-sm">
        <Link to="/" className="marque" style={{ color: '#fff' }} aria-label="ImmoPilot, accueil">
          <span className="marque-carre" aria-hidden="true">IP</span>
          <span className="marque-nom">ImmoPilot</span>
        </Link>
        <p>
          Clément Vierling · La Wantzenau (67) ·{' '}
          <a href="mailto:immo_pilot@outlook.fr" className="hover:text-white transition-colors">
            immo_pilot@outlook.fr
          </a>
        </p>
        <Link to="/mentions-legales" className="hover:text-white transition-colors">
          Mentions légales
        </Link>
      </div>
    </footer>
  )
}
