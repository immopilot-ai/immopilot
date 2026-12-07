import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

const TEL = '07 67 50 45 62'
const TEL_LIEN = 'tel:+33767504562'
const MAIL = 'clement@immopilot-ia.fr'
const MAIL_LIEN =
  'mailto:clement@immopilot-ia.fr?subject=' + encodeURIComponent('15 minutes à l\'agence')

// Petit libellé en capitales, utilisé en tête de chaque section
function Etiquette({ children, clair = false }) {
  return (
    <p
      className={`font-corps font-medium uppercase tracking-[0.18em] text-xs mb-6 ${
        clair ? 'text-ardoise-pale' : 'text-ardoise'
      }`}
    >
      {children}
    </p>
  )
}

const taches = [
  {
    titre: 'Les demandes Leboncoin',
    texte:
      'Elles arrivent le soir, le week-end, entre deux visites. Il faut répondre vite, puis noter qui cherche quoi. La deuxième partie saute souvent.',
  },
  {
    titre: 'Les acquéreurs perdus de vue',
    texte:
      'Quelqu\'un visite, ne donne plus de nouvelles, et six mois plus tard le bien qu\'il lui fallait rentre. Personne ne pense à le rappeler.',
  },
  {
    titre: 'Les vendeurs estimés non relancés',
    texte:
      'Une estimation, un « on vous recontacte », puis plus rien. Ce sont des mandats possibles qui partent chez le voisin.',
  },
  {
    titre: 'Le suivi des dossiers jusqu\'à l\'acte',
    texte:
      'Pièces à réclamer, dates à surveiller, notaire et banque à relancer. Du temps passé à vérifier plutôt qu\'à vendre.',
  },
]

const principes = [
  {
    titre: 'Je pars de ce que vous utilisez déjà',
    texte:
      'Votre boîte mail, votre logiciel (Modelo, Netty, Hektor…), votre fichier Excel ou votre site. Rien de plus à remplir, aucun écran de plus à ouvrir.',
  },
  {
    titre: 'Vous gardez la main',
    texte:
      'Vous recevez des alertes et des brouillons de réponse dans votre boîte mail. Rien ne part à vos clients sans votre accord.',
  },
  {
    titre: 'Un interlocuteur, pas un support',
    texte:
      'J\'habite à La Wantzenau. Je viens à l\'agence, je regarde comment vous travaillez, et vous m\'appelez directement si quelque chose ne va pas.',
  },
]

export default function Home() {
  return (
    <>
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] bg-ardoise text-blanc px-4 py-2 font-corps font-medium"
      >
        Aller au contenu
      </a>

      <Header />

      <main id="contenu-principal">
        {/* ── 1. Accroche ─────────────────────────────────────────── */}
        <section className="border-b border-encre/10">
          <div className="conteneur grid lg:grid-cols-12 gap-12 lg:gap-10 py-16 md:py-24 lg:py-28">
            <div className="lg:col-span-7">
              <Etiquette>Petites agences indépendantes · Bas-Rhin</Etiquette>
              <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] text-encre">
                Moins de temps sur le suivi.{' '}
                <span className="text-ardoise">Plus de temps pour vendre.</span>
              </h1>
              <p className="mt-8 text-lg md:text-xl leading-relaxed text-encre/75 max-w-xl">
                Je prends en charge les tâches qui vous prennent du temps sans faire
                vendre, à partir de ce que vous utilisez déjà. Rien de plus à remplir.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={TEL_LIEN}
                  className="inline-flex justify-center items-center font-corps font-medium bg-encre text-blanc px-7 py-4 hover:bg-ardoise transition-colors"
                >
                  Appeler Clément · {TEL}
                </a>
                <a
                  href={MAIL_LIEN}
                  className="inline-flex justify-center items-center font-corps font-medium border border-encre text-encre px-7 py-4 hover:bg-encre hover:text-blanc transition-colors"
                >
                  M'écrire
                </a>
              </div>
            </div>

            {/* Exemple d'alerte reçue le matin : montre le service plutôt que de le décrire */}
            <div className="lg:col-span-5 lg:pt-4">
              <figure className="border border-encre bg-blanc">
                <div className="flex items-center justify-between border-b border-encre/15 px-5 py-3">
                  <span className="font-corps font-medium text-xs uppercase tracking-[0.14em] text-encre/50">
                    Votre boîte mail · 7h45
                  </span>
                  <span className="w-2 h-2 bg-ardoise" aria-hidden="true" />
                </div>
                <div className="px-5 pt-5 pb-6">
                  <p className="font-corps text-sm text-encre/55">Nouveau bien : 3 pièces, Hœrdt</p>
                  <p className="font-titre font-semibold text-2xl md:text-[1.7rem] leading-tight mt-2 text-encre">
                    3 anciens contacts correspondent
                  </p>
                  <ul className="mt-5 divide-y divide-encre/10 border-t border-b border-encre/10">
                    {[
                      ['M. et Mme L.', 'visite d\'un 3 pièces à Hœrdt, mars'],
                      ['Julie R.', 'demande Leboncoin, budget 240 000 €'],
                      ['Karim B.', 'cherche 3 pièces, secteur Hœrdt'],
                    ].map(([nom, detail]) => (
                      <li key={nom} className="flex items-baseline justify-between gap-4 py-3">
                        <span className="font-corps font-medium text-sm text-encre">{nom}</span>
                        <span className="font-corps text-xs text-encre/55 text-right">{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-corps text-xs text-encre/50">
                    Coordonnées et raison du rapprochement pour chacun.
                  </p>
                </div>
              </figure>
              <figcaption className="mt-3 font-corps text-xs text-encre/45">
                Exemple fictif d'alerte. Les noms sont inventés.
              </figcaption>
            </div>
          </div>
        </section>

        {/* ── 2. Les tâches ─────────────────────────────────────────── */}
        <section className="border-b border-encre/10">
          <div className="conteneur py-16 md:py-24">
            <Etiquette>Ce que je vois dans les agences</Etiquette>
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] max-w-3xl">
              Quatre tâches qui prennent du temps sans faire vendre.
            </h2>
            <div className="mt-12 md:mt-16 grid md:grid-cols-2 border-t border-l border-encre/15">
              {taches.map((t, i) => (
                <article key={t.titre} className="border-r border-b border-encre/15 p-7 md:p-10">
                  <p className="font-titre font-semibold text-ardoise text-lg">0{i + 1}</p>
                  <h3 className="mt-4 text-2xl leading-tight">{t.titre}</h3>
                  <p className="mt-4 leading-relaxed text-encre/70">{t.texte}</p>
                </article>
              ))}
            </div>
            <p className="mt-10 text-lg text-encre/75 max-w-2xl leading-relaxed">
              Chaque agence a son point faible. On commence par celui qui vous coûte le
              plus, et seulement celui-là.
            </p>
          </div>
        </section>

        {/* ── 3. L'exemple ──────────────────────────────────────────── */}
        <section className="bg-ardoise-profonde text-blanc">
          <div className="conteneur py-16 md:py-24 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <Etiquette clair>Un exemple concret</Etiquette>
              <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08]">
                Le 3 pièces à Hœrdt.
              </h2>
            </div>
            <ol className="lg:col-span-7 border-t border-blanc/20">
              {[
                ['Il y a six mois', 'Un couple visite un 3 pièces à Hœrdt. Le bien ne leur convient pas, ils ne donnent plus de nouvelles.'],
                ['Ce matin', 'Vous rentrez un nouveau 3 pièces à Hœrdt.'],
                ['Dans votre boîte mail', 'Un message : « 3 anciens contacts correspondent », avec leurs coordonnées et la raison. Vous n\'avez plus qu\'à appeler.'],
              ].map(([quand, quoi]) => (
                <li key={quand} className="grid sm:grid-cols-[11rem_1fr] gap-2 sm:gap-8 py-6 border-b border-blanc/20">
                  <span className="font-corps font-medium uppercase tracking-[0.14em] text-xs text-ardoise-pale pt-1">
                    {quand}
                  </span>
                  <span className="text-lg leading-relaxed text-blanc/85">{quoi}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 4. La façon de travailler ─────────────────────────────── */}
        <section className="border-b border-encre/10">
          <div className="conteneur py-16 md:py-24">
            <Etiquette>Comment je travaille</Etiquette>
            <div className="grid md:grid-cols-3 gap-10 md:gap-12">
              {principes.map((p) => (
                <div key={p.titre} className="border-t-2 border-encre pt-6">
                  <h3 className="text-2xl leading-tight">{p.titre}</h3>
                  <p className="mt-4 leading-relaxed text-encre/70">{p.texte}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Le démarrage + contact ─────────────────────────────── */}
        <section id="contact" className="scroll-mt-20">
          <div className="conteneur py-16 md:py-24 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <Etiquette>Pour être transparent</Etiquette>
              <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08]">
                Je démarre. Je cherche trois agences du Bas-Rhin.
              </h2>
              <p className="mt-8 text-lg leading-relaxed text-encre/75 max-w-xl">
                Pour ces trois agences, la mise en place est offerte. En échange, je vous
                demande un retour honnête. Je passe 15 minutes à l'agence : si je ne vois
                rien d'utile pour vous, je vous le dis, et je ne vous relance pas.
              </p>
            </div>

            <div className="lg:col-span-5 border border-encre p-7 md:p-10 self-start">
              <p className="font-titre font-semibold text-2xl">Clément Vierling</p>
              <p className="mt-1 text-encre/60">ImmoPilot · La Wantzenau</p>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={TEL_LIEN}
                  className="inline-flex justify-center items-center font-corps font-medium bg-encre text-blanc px-6 py-4 hover:bg-ardoise transition-colors"
                >
                  {TEL}
                </a>
                <a
                  href={MAIL_LIEN}
                  className="inline-flex justify-center items-center font-corps font-medium border border-encre px-6 py-4 hover:bg-encre hover:text-blanc transition-colors break-all"
                >
                  {MAIL}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
