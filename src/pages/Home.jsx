import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import '../site.css'

const TEL = '07 67 50 45 62'
const TEL_LIEN = 'tel:+33767504562'
const MAIL = 'clement@immopilot-ia.fr'
const MAIL_LIEN =
  'mailto:clement@immopilot-ia.fr?subject=' + encodeURIComponent("15 minutes à l'agence")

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
      'Votre boîte mail, votre logiciel (Modelo, Netty, Hektor…), votre fichier Excel ou votre site. Rien de plus à remplir, aucun écran de plus à ouvrir.',
    picto: (
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    ),
  },
  {
    teinte: 'emeraude',
    titre: 'Vous gardez la main',
    texte:
      'Vous recevez des alertes et des brouillons de réponse dans votre boîte mail. Rien ne part à vos clients sans votre accord.',
    picto: (
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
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

// Exemple fictif affiché dans l'aperçu de l'accroche
const contacts = [
  { initiales: 'ML', nom: 'M. et Mme L.', detail: "Ont visité un 3 pièces à Hœrdt en mars", badge: 'Visite', teinte: 'rose' },
  { initiales: 'JR', nom: 'Julie R.', detail: 'Demande Leboncoin · budget 240 000 €', badge: 'Leboncoin', teinte: 'indigo' },
  { initiales: 'KB', nom: 'Karim B.', detail: 'Cherche un 3 pièces, secteur Hœrdt', badge: 'Fichier', teinte: 'ciel' },
]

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

export default function Home() {
  return (
    <div className="site min-h-screen">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] btn btn-plein"
      >
        Aller au contenu
      </a>

      <Header />

      <main id="contenu-principal">
        {/* ── 1. Accroche ─────────────────────────────────────────── */}
        <section className="enveloppe grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center pt-12 md:pt-20 pb-16 md:pb-24">
          <div>
            <span className="pastille">
              <span className="pastille-point" aria-hidden="true" />
              Petites agences indépendantes du Bas-Rhin
            </span>
            <h1 className="mt-6 text-[clamp(2.3rem,5vw,3.6rem)]">
              Moins de temps sur le suivi.{' '}
              <span
                style={{ background: 'var(--deg-indigo)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
              >
                Plus de temps pour vendre.
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl texte-2 max-w-xl" style={{ fontWeight: 500 }}>
              Je prends en charge les tâches qui vous prennent du temps sans faire vendre,
              à partir de ce que vous utilisez déjà. Rien de plus à remplir.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <a href={TEL_LIEN} className="btn btn-plein">
                <IconeTel /> Appeler Clément · {TEL}
              </a>
              <a href={MAIL_LIEN} className="btn btn-clair">
                M'écrire
              </a>
            </div>
          </div>

          {/* Aperçu de ce que l'agence reçoit, au style de l'outil */}
          <figure className="min-w-0">
            <div className="carte apercu">
              <div className="flex items-center justify-between px-1 pb-4">
                <div>
                  <p className="font-extrabold text-[17px] leading-tight">À appeler</p>
                  <p className="text-xs texte-3">Ce matin, 7h45</p>
                </div>
                <span className="pastille" style={{ fontSize: 12 }}>
                  <span className="pastille-point" aria-hidden="true" /> À jour
                </span>
              </div>
              <div className="tuile" data-teinte="indigo">
                <p className="text-[13px] font-semibold opacity-90">Nouveau bien · 3 pièces, Hœrdt</p>
                <p className="mt-2 text-[34px] font-extrabold leading-none tracking-tight">3</p>
                <p className="mt-1.5 text-[15px] font-bold">anciens contacts correspondent</p>
              </div>
              <ul className="mt-3 flex flex-col gap-2">
                {contacts.map((c) => (
                  <li key={c.nom} className="ligne-contact" data-teinte={c.teinte}>
                    <span className="avatar" aria-hidden="true">{c.initiales}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-bold truncate">{c.nom}</span>
                        <span className="badge hidden sm:inline">{c.badge}</span>
                      </span>
                      <span className="block text-xs texte-2 truncate">{c.detail}</span>
                    </span>
                    <span className="mini-appeler" aria-hidden="true">Appeler</span>
                  </li>
                ))}
              </ul>
            </div>
            <figcaption className="mt-3 text-xs texte-3 text-center">
              Exemple fictif. Les noms sont inventés.
            </figcaption>
          </figure>
        </section>

        {/* ── 2. Les tâches ─────────────────────────────────────────── */}
        <section className="enveloppe pb-16 md:pb-24">
          <p className="etiquette">Ce que je vois dans les agences</p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] max-w-3xl">
            Quatre tâches qui prennent du temps sans faire vendre.
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-4 md:gap-5">
            {taches.map((t, i) => (
              <article key={t.titre} className="carte carte-hover p-6 md:p-7" data-teinte={t.teinte}>
                <span className="num-carre">{i + 1}</span>
                <h3 className="mt-5 text-xl">{t.titre}</h3>
                <p className="mt-2.5 texte-2">{t.texte}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-lg font-semibold max-w-2xl">
            Chaque agence a son point faible. On commence par celui qui vous coûte le plus,
            et seulement celui-là.
          </p>
        </section>

        {/* ── 3. L'exemple ──────────────────────────────────────────── */}
        <section className="enveloppe pb-16 md:pb-24">
          <div className="bande-sombre p-7 md:p-12 grid lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <p className="etiquette" style={{ color: '#A5B4FC' }}>Un exemple concret</p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)]">Le 3 pièces à Hœrdt.</h2>
              <p className="mt-4" style={{ color: '#94A3B8' }}>
                Le genre de vente qu'on rate sans s'en rendre compte.
              </p>
            </div>
            <ol className="lg:col-span-3 flex flex-col gap-3">
              {[
                ['Il y a six mois', 'Un couple visite un 3 pièces à Hœrdt. Le bien ne leur convient pas, ils ne donnent plus de nouvelles.'],
                ['Ce matin', 'Vous rentrez un nouveau 3 pièces à Hœrdt.'],
                ['Dans votre boîte mail', 'Un message : « 3 anciens contacts correspondent », avec leurs coordonnées et la raison. Vous n\'avez plus qu\'à appeler.'],
              ].map(([quand, quoi], i) => (
                <li key={quand} className="etape-sombre flex gap-4 p-5">
                  <span className="num-carre shrink-0" data-teinte={['rose', 'orange', 'emeraude'][i]}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-bold" style={{ color: '#fff' }}>{quand}</span>
                    <span className="block mt-1" style={{ color: '#CBD5E1' }}>{quoi}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 3 bis. L'outil en images ───────────────────────────────── */}
        <section className="enveloppe pb-16 md:pb-24">
          <p className="etiquette">Ce que vous voyez</p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] max-w-3xl">
            Chaque matin, la liste des gens à appeler.
          </h2>
          <p className="mt-4 text-lg texte-2 max-w-2xl">
            Sur votre ordinateur ou votre téléphone. Un nom, la raison, un bouton pour
            appeler ou envoyer un SMS déjà rédigé.
          </p>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <figure className="lg:col-span-9 min-w-0">
              <div className="carte overflow-hidden" style={{ boxShadow: '0 30px 70px -24px rgba(15,23,42,.30)' }}>
                <div className="flex items-center gap-1.5 px-4 py-3 border-b" style={{ borderColor: 'var(--filet)' }} aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#F87171' }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#FBBF24' }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#34D399' }} />
                </div>
                <img
                  src="/images/outil/a-appeler.webp"
                  width="1600" height="1000" loading="lazy"
                  alt="Écran « À appeler » : 7 personnes à appeler, avec pour chacune le bien à lui proposer et les boutons Appeler, SMS prêt et Écrire"
                  className="block w-full h-auto"
                />
              </div>
            </figure>
            <figure className="hidden lg:block lg:col-span-3">
              <div
                className="overflow-hidden"
                style={{ borderRadius: 32, border: '8px solid var(--rail)', boxShadow: '0 30px 70px -24px rgba(15,23,42,.40)' }}
              >
                <img
                  src="/images/outil/mobile.webp"
                  width="600" height="1051" loading="lazy"
                  alt="Le même écran sur téléphone, avec le bouton Appeler en grand"
                  className="block w-full h-auto"
                />
              </div>
            </figure>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                img: '/images/outil/pourquoi.webp', w: 1200, h: 557,
                titre: 'Pourquoi cette personne ?',
                texte: 'Critère par critère : sa recherche, le bien, ce qui colle. Vous restez juge.',
                alt: 'Détail d\'un rapprochement : type, secteur, budget, pièces et surface comparés, tous validés',
                teinte: 'emeraude',
              },
              {
                img: '/images/outil/mes-biens.webp', w: 1200, h: 581,
                titre: 'Vos biens, relus chaque matin',
                texte: 'Nouveaux biens et baisses de prix repérés sur votre site, avec le nombre de personnes à prévenir.',
                alt: 'Écran « Mes biens » : quatre biens en vente, nouveaux ou en baisse de prix, avec le nombre de personnes à prévenir',
                teinte: 'indigo',
              },
            ].map((c) => (
              <figure key={c.titre} className="carte overflow-hidden" data-teinte={c.teinte}>
                <img src={c.img} width={c.w} height={c.h} loading="lazy" alt={c.alt} className="block w-full h-auto border-b" style={{ borderColor: 'var(--filet)' }} />
                <figcaption className="p-6">
                  <span className="block text-lg font-extrabold">{c.titre}</span>
                  <span className="block mt-1.5 texte-2">{c.texte}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-xs texte-3">
            Captures de l'outil avec une agence et des contacts fictifs.
          </p>
        </section>

        {/* ── 4. La façon de travailler ─────────────────────────────── */}
        <section className="enveloppe pb-16 md:pb-24">
          <p className="etiquette">Comment je travaille</p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] max-w-3xl">
            Rien à apprendre, rien à ressaisir.
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-4 md:gap-5">
            {principes.map((p) => (
              <div key={p.titre} className="carte p-6 md:p-7" data-teinte={p.teinte}>
                <span className="picto-pale">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">{p.picto}</svg>
                </span>
                <h3 className="mt-5 text-lg">{p.titre}</h3>
                <p className="mt-2.5 texte-2">{p.texte}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 5. Le démarrage + contact ─────────────────────────────── */}
        <section id="contact" className="enveloppe pb-20 md:pb-28 scroll-mt-24">
          <div className="grid lg:grid-cols-5 gap-5">
            <div className="tuile lg:col-span-3" data-teinte="indigo" style={{ padding: 'clamp(28px, 4vw, 48px)' }}>
              <p className="text-xs font-bold uppercase tracking-[0.12em] opacity-85">Pour être transparent</p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)]">
                Je démarre. Je cherche trois agences du Bas-Rhin.
              </h2>
              <p className="mt-5 text-lg opacity-95 max-w-xl">
                Pour ces trois agences, la mise en place est offerte. En échange, je vous
                demande un retour honnête. Je passe 15 minutes à l'agence : si je ne vois
                rien d'utile pour vous, je vous le dis, et je ne vous relance pas.
              </p>
            </div>

            <div className="carte lg:col-span-2 p-7 md:p-9 flex flex-col">
              <div className="flex items-center gap-4">
                <img
                  src="/images/clement-vierling.webp"
                  width="480" height="480"
                  alt="Clément Vierling"
                  className="shrink-0 object-cover"
                  style={{ width: 96, height: 96, borderRadius: 22, boxShadow: '0 10px 24px -10px rgba(15,23,42,.35)' }}
                />
                <span>
                  <span className="block text-lg font-extrabold">Clément Vierling</span>
                  <span className="block text-sm texte-3">ImmoPilot · La Wantzenau</span>
                </span>
              </div>
              <div className="mt-7 flex flex-col gap-3">
                <a href={TEL_LIEN} className="btn btn-plein">
                  <IconeTel /> {TEL}
                </a>
                <a href={MAIL_LIEN} className="btn btn-clair">
                  {MAIL}
                </a>
              </div>
              <p className="mt-5 text-sm texte-3">
                15 minutes à l'agence ou en visio, quand ça vous arrange.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
