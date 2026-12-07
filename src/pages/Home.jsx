import { useEffect, useRef, useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import '../site.css'

const TEL = '07 67 50 45 62'
const TEL_LIEN = 'tel:+33767504562'
const MAIL = 'immo_pilot@outlook.fr'
const MAIL_LIEN =
  'mailto:immo_pilot@outlook.fr?subject=' + encodeURIComponent("15 minutes à l'agence")

const taches = [
  {
    teinte: 'indigo',
    titre: 'Les demandes Leboncoin',
    texte:
      "Elles arrivent le soir, le week-end, entre deux visites. Il faut répondre vite, puis noter qui cherche quoi. La deuxième partie saute souvent.",
  },
  {
    teinte: 'rose',
    titre: 'Les acquéreurs perdus de vue',
    texte:
      "Quelqu'un visite, ne donne plus de nouvelles, et six mois plus tard le bien qu'il lui fallait rentre. Personne ne pense à le rappeler.",
  },
  {
    teinte: 'orange',
    titre: 'Les vendeurs estimés non relancés',
    texte:
      'Une estimation, un « on vous recontacte », puis plus rien. Ce sont des mandats possibles qui partent chez le voisin.',
  },
  {
    teinte: 'ciel',
    titre: "Le suivi des dossiers jusqu'à l'acte",
    texte:
      "Pièces à réclamer, dates à surveiller, notaire et banque à relancer. Du temps passé à vérifier plutôt qu'à vendre.",
  },
]

const principes = [
  {
    teinte: 'indigo',
    titre: 'Je pars de ce que vous utilisez déjà',
    texte:
      'Votre boîte mail, votre logiciel (Apimo, Hektor, Netty…), votre fichier Excel ou votre site. Rien de plus à remplir, aucun écran de plus à ouvrir.',
    picto: <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
  },
  {
    teinte: 'emeraude',
    titre: 'Vous gardez la main',
    texte:
      'Vous recevez des alertes et des brouillons de réponse dans votre boîte mail. Rien ne part à vos clients sans votre accord.',
    picto: <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    teinte: 'rose',
    titre: 'Un interlocuteur, pas un support',
    texte:
      "J'habite à La Wantzenau. Je viens à l'agence, je regarde comment vous travaillez, et vous m'appelez directement si quelque chose ne va pas.",
    picto: (
      <>
        <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="2" />
        <path d="M5 19.5c1.2-3.2 3.9-5 7-5s5.8 1.8 7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
]

const bandeau = [
  'Demandes Leboncoin traitées',
  'Acquéreurs rappelés au bon moment',
  'Vendeurs relancés après estimation',
  "Dossiers suivis jusqu'à l'acte",
  'Rien de plus à remplir',
]

// Notifications qui défilent autour du téléphone (exemples fictifs)
const notifications = [
  { titre: '3 anciens contacts correspondent', texte: 'Nouveau 3 pièces à Hœrdt. Voir qui appeler.', heure: '7:45' },
  { titre: 'Nouvelle demande Leboncoin', texte: 'Brouillon de réponse prêt pour Julie R.', heure: '21:12' },
  { titre: 'Vendeur à relancer', texte: 'Estimation à Brumath il y a 3 mois, sans nouvelles.', heure: '8:30' },
  { titre: 'Baisse de prix publiée', texte: 'Maison à Brumath : 2 acquéreurs à prévenir.', heure: '7:46' },
]

function Notif({ n, className, style }) {
  return (
    <div className={`notif ${className}`} style={style} role="img" aria-label={`Notification : ${n.titre}. ${n.texte}`}>
      <img src="/favicon.png" alt="" aria-hidden="true" width="34" height="34" className="shrink-0" style={{ width: 34, height: 34, borderRadius: 9 }} />
      <span className="min-w-0">
        <span className="flex justify-between text-[11px] font-semibold" style={{ color: '#64748B' }}>
          <span>ImmoPilot</span><span>{n.heure}</span>
        </span>
        <span className="block text-[14px] font-extrabold leading-snug mt-0.5">{n.titre}</span>
        <span className="block text-[12.5px] leading-snug" style={{ color: '#475569' }}>{n.texte}</span>
      </span>
    </div>
  )
}

// Titre révélé mot par mot
function MotsAnimes({ texte, depart = 0, className = '' }) {
  return texte.split(' ').map((m, i) => (
    <span key={i} className={`mot ${className}`} style={{ '--delai': `${depart + i * 70}ms` }}>
      {m}{' '}
    </span>
  ))
}

function IconeTel() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

// Apparition des blocs au défilement + léger parallaxe du téléphone
function useAnimations(telRef) {
  useEffect(() => {
    document.documentElement.classList.add('js')
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = document.querySelectorAll('[data-apparait]')
    if (reduit || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'))
      return
    }
    const io = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))

    let raf = 0
    const auScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900)
        if (telRef.current && window.innerWidth >= 1024) telRef.current.style.transform = `translateY(${y * -0.12}px) rotate(${-2 + y * 0.003}deg)`
      })
    }
    window.addEventListener('scroll', auScroll, { passive: true })
    auScroll()

    // Téléphone qui suit la souris + reflet lumineux sur les cartes (ordinateur seulement)
    const auMouvement = (e) => {
      if (window.innerWidth < 1024) return
      const incl = document.querySelector('.inclinaison')
      if (incl) {
        const r = incl.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
        const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
        incl.style.setProperty('--ry', `${dx * 18}deg`)
        incl.style.setProperty('--rx', `${dy * -12}deg`)
      }
      const carte = e.target.closest && e.target.closest('.projecteur')
      if (carte) {
        const r = carte.getBoundingClientRect()
        carte.style.setProperty('--mx', `${e.clientX - r.left}px`)
        carte.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
    }
    window.addEventListener('pointermove', auMouvement, { passive: true })
    return () => { io.disconnect(); window.removeEventListener('scroll', auScroll); window.removeEventListener('pointermove', auMouvement); cancelAnimationFrame(raf) }
  }, [telRef])
}

export default function Home() {
  // Palette retenue par Clément le 7 déc. 2026
  const palette = 'menthe'
  const telRef = useRef(null)
  useAnimations(telRef)
  const [tour, setTour] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setTour((v) => v + 1), 3400)
    return () => clearInterval(t)
  }, [])
  const notifHaut = notifications[tour % notifications.length]
  const notifBas = notifications[(tour + 2) % notifications.length]

  return (
    <div className="site min-h-screen" data-palette={palette}>
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] btn btn-plein"
      >
        Aller au contenu
      </a>

      <Header />

      <main id="contenu-principal">
        {/* ── 1. Accroche sombre ───────────────────────────────────── */}
        <section className="clair-hero">
          <div className="grille-fond" aria-hidden="true" />
          <div className="aurore" aria-hidden="true">
            <span className="tache t1" /><span className="tache t2" /><span className="tache t3" /><span className="tache t4" />
          </div>
          <div className="particules" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, i) => <span key={i} style={{ '--i': i }} />)}
          </div>

          <div className="enveloppe relative grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center pt-14 md:pt-24 pb-20 md:pb-28">
            <div className="lg:col-span-7">
              <span className="pastille entree">
                <span className="pastille-point" aria-hidden="true" />
                Petites agences indépendantes du Bas-Rhin
              </span>
              <h1 className="mt-7 text-[clamp(2.6rem,6.2vw,5rem)]" style={{ lineHeight: 1.02 }}>
                <MotsAnimes texte="Moins de temps sur le suivi." depart={100} />
                <MotsAnimes texte="Plus de temps pour vendre." depart={480} className="texte-degrade surligne" />
              </h1>
              <p className="mt-7 text-lg md:text-xl max-w-xl entree h-texte-2" style={{ '--delai': '850ms' }}>
                Je prends en charge les tâches qui vous prennent du temps sans faire vendre,
                à partir de ce que vous utilisez déjà. Rien de plus à remplir.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3 entree" style={{ '--delai': '1000ms' }}>
                <a href={TEL_LIEN} className="btn btn-plein brillance" style={{ padding: '16px 24px' }}>
                  <IconeTel /> Appeler Clément · {TEL}
                </a>
                <a href={MAIL_LIEN} className="btn btn-clair" style={{ padding: '16px 24px' }}>
                  M'écrire
                </a>
              </div>
            </div>

            {/* Téléphone avec l'écran réel de l'outil (données fictives) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <figure className="relative entree" style={{ '--delai': '250ms' }}>
                <div className="inclinaison">
                <div ref={telRef} className="telephone" style={{ transform: 'rotate(-2deg)' }}>
                  <div className="ecran">
                    <div className="ilot" aria-hidden="true" />
                    <div className="statut" aria-hidden="true">
                      <span>7:45</span>
                      <span className="flex items-center gap-1.5">
                        <svg width="17" height="11" viewBox="0 0 17 11" fill="#0F172A"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
                        <svg width="24" height="12" viewBox="0 0 24 12" fill="none"><rect x=".5" y=".5" width="20" height="11" rx="3" stroke="#0F172A" opacity=".5"/><rect x="2" y="2" width="15" height="8" rx="1.8" fill="#0F172A"/><rect x="21.5" y="4" width="1.8" height="4" rx=".9" fill="#0F172A" opacity=".5"/></svg>
                      </span>
                    </div>
                    <img
                      src={`/images/outil/mobile-${palette}.webp`}
                      width="600" height="1298"
                      alt="Écran « À appeler » sur téléphone : 7 personnes à appeler ce matin, avec un bouton Appeler"
                    />
                    <div className="reflet" aria-hidden="true" />
                  </div>
                </div>
                </div>

                <Notif key={`h${tour}`} n={notifHaut} className="notif-cycle -left-3 sm:-left-24 top-24" />
                <Notif key={`b${tour}`} n={notifBas} className="notif-cycle hidden sm:flex -right-10 bottom-28" style={{ animationDelay: '350ms' }} />
                <figcaption className="mt-6 text-xs text-center h-texte-3">
                  Écran réel, agence et contacts fictifs.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Bandeau défilant */}
          <div className="relative border-t overflow-hidden py-5 bandeau-filet" aria-hidden="true">
            <div className="defile">
              {[...bandeau, ...bandeau].map((t, i) => (
                <span key={i} className="flex items-center gap-8 pr-8 text-sm md:text-base font-semibold whitespace-nowrap h-texte-2">
                  {t}
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--indigo)' }} />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. Les tâches ─────────────────────────────────────────── */}
        <section className="enveloppe py-20 md:py-28">
          <div data-apparait>
            <p className="etiquette">Ce que je vois dans les agences</p>
            <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.4rem)] max-w-3xl">
              Quatre tâches qui prennent du temps sans faire vendre.
            </h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 gap-4 md:gap-5">
            {taches.map((t, i) => (
              <article
                key={t.titre}
                className="carte carte-hover projecteur p-7 md:p-8"
                data-teinte={t.teinte}
                data-apparait
                style={{ '--delai': `${i * 90}ms` }}
              >
                <span className="num-carre">{i + 1}</span>
                <h3 className="mt-5 text-[22px]">{t.titre}</h3>
                <p className="mt-3 texte-2 text-[16px]">{t.texte}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-xl font-bold max-w-2xl" data-apparait>
            Chaque agence a son point faible. On commence par celui qui vous coûte le plus,
            et seulement celui-là.
          </p>
        </section>

        {/* ── 3. L'exemple ──────────────────────────────────────────── */}
        <section className="enveloppe pb-20 md:pb-28">
          <div className="bande-claire p-8 md:p-14 grid lg:grid-cols-5 gap-10 lg:gap-12" data-apparait>
            <div className="lg:col-span-2">
              <p className="etiquette">Un exemple concret</p>
              <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.2rem)]">Le 3 pièces à Hœrdt.</h2>
              <p className="mt-4 text-lg texte-2">
                Le genre de vente qu'on rate sans s'en rendre compte.
              </p>
            </div>
            <ol className="lg:col-span-3 flex flex-col gap-3 ligne-etapes" data-apparait>
              {[
                ['Il y a six mois', 'Un couple visite un 3 pièces à Hœrdt. Le bien ne leur convient pas, ils ne donnent plus de nouvelles.'],
                ['Ce matin', 'Vous rentrez un nouveau 3 pièces à Hœrdt.'],
                ['Dans votre boîte mail', "Un message : « 3 anciens contacts correspondent », avec leurs coordonnées et la raison. Vous n'avez plus qu'à appeler."],
              ].map(([quand, quoi], i) => (
                <li
                  key={quand}
                  className="etape-claire flex gap-4 p-5"
                  data-apparait
                  style={{ '--delai': `${150 + i * 120}ms` }}
                >
                  <span className="num-carre shrink-0" data-teinte={['indigo', 'orange', 'emeraude'][i]}>{i + 1}</span>
                  <span>
                    <span className="block font-bold">{quand}</span>
                    <span className="block mt-1 text-[16px] texte-2">{quoi}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 4. La façon de travailler ─────────────────────────────── */}
        <section className="enveloppe pb-20 md:pb-28">
          <div data-apparait>
            <p className="etiquette">Comment je travaille</p>
            <h2 className="mt-3 text-[clamp(2rem,4.2vw,3.4rem)] max-w-3xl">
              Rien à apprendre, rien à ressaisir.
            </h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-4 md:gap-5">
            {principes.map((p, i) => (
              <div
                key={p.titre}
                className="carte carte-hover projecteur p-7 md:p-8"
                data-teinte={p.teinte}
                data-apparait
                style={{ '--delai': `${i * 100}ms` }}
              >
                <span className="picto-pale">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">{p.picto}</svg>
                </span>
                <h3 className="mt-5 text-xl">{p.titre}</h3>
                <p className="mt-3 texte-2 text-[16px]">{p.texte}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. Contact ────────────────────────────────────────────── */}
        <section id="contact" className="clair-hero scroll-mt-16">
          <div className="halo" aria-hidden="true" style={{ width: 560, height: 560, left: '-10%', top: '-30%', background: 'var(--h-halo-1)' }} />
          <div className="halo" aria-hidden="true" style={{ width: 420, height: 420, right: '-5%', bottom: '-30%', background: 'var(--h-halo-2)' }} />
          <div className="enveloppe relative py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7" data-apparait>
              <p className="etiquette">On en parle ?</p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.6vw,3.8rem)]">
                15 minutes à l'agence.{' '}
                <span className="texte-degrade">Une réponse franche.</span>
              </h2>
              <p className="mt-6 text-lg md:text-xl max-w-xl h-texte-2">
                Je regarde comment vous travaillez et je vous dis si je peux vous faire gagner
                du temps. Si je ne vois rien d'utile, je vous le dis, et je ne vous relance pas.
              </p>
            </div>

            <div
              className="lg:col-span-5 p-7 md:p-9 carte-contact"
              data-apparait
              style={{ '--delai': '120ms' }}
            >
              <div className="flex items-center gap-4">
                <img
                  src="/images/clement-vierling.webp"
                  width="480" height="480"
                  alt="Clément Vierling"
                  className="shrink-0 object-cover"
                  style={{ width: 96, height: 96, borderRadius: 22, boxShadow: '0 10px 24px -10px rgba(15,23,42,.35)' }}
                />
                <span>
                  <span className="block text-xl font-extrabold">Clément Vierling</span>
                  <span className="block text-sm texte-3">ImmoPilot · La Wantzenau</span>
                </span>
              </div>
              <div className="mt-7 flex flex-col gap-3">
                <a href={TEL_LIEN} className="btn btn-plein" style={{ padding: '16px 20px' }}>
                  <IconeTel /> {TEL}
                </a>
                <a href={MAIL_LIEN} className="btn btn-clair" style={{ padding: '16px 20px' }}>
                  {MAIL}
                </a>
              </div>
              <p className="mt-5 text-sm texte-3">
                À l'agence ou en visio, quand ça vous arrange.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
