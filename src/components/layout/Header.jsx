import { Link } from 'react-router-dom'

// En-tête sobre, fond blanc : logo à gauche, téléphone et contact à droite.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-blanc border-b border-encre/10">
      <div className="conteneur flex items-center justify-between h-16 md:h-20">
        <Link to="/" aria-label="ImmoPilot, retour à l'accueil" className="shrink-0">
          <img src="/logo-sombre.png" alt="ImmoPilot" className="h-6 md:h-8 w-auto" />
        </Link>

        <nav className="flex items-center gap-5 md:gap-8" aria-label="Navigation principale">
          <a
            href="tel:+33767504562"
            className="hidden sm:inline font-corps font-normal text-sm text-encre/70 hover:text-encre transition-colors"
          >
            07 67 50 45 62
          </a>
          <a
            href="/#contact"
            className="font-corps font-medium text-sm bg-encre text-blanc px-4 md:px-5 py-2.5 hover:bg-ardoise transition-colors"
          >
            Me contacter
          </a>
        </nav>
      </div>
    </header>
  )
}
