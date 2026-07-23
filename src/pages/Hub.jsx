import { Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Container, Section, Eyebrow, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import YouTubeEmbed from '../components/ui/YouTubeEmbed'
import PageFaq from '../components/ui/PageFaq'

/** Generic hub page (Arythmies / Traitements). */
export default function Hub({ path, eyebrow, title, answer, crumbs, items, videos }) {
  return (
    <>
      <Seo path={path} title={title} description={answer} />
      <PageHero crumbs={crumbs} eyebrow={eyebrow} title={title} answer={answer} />
      <Section className="bg-ivoire py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((it, i) => (
              <Reveal key={it.href} delay={i * 0.06}>
                {/* v2.4 (H1) : carte-lien au frame-premium — le dégradé se renforce au survol
                    (frame-premium-hover remplace hover:border-*, invisible sous le double-bg). */}
                <Link to={it.href} className="frame-premium frame-premium-hover group flex h-full items-center justify-between gap-4 rounded-card p-6 shadow-warm transition-all hover:-translate-y-0.5 hover:shadow-warm-lift">
                  <div>
                    <h2 className="font-display text-xl text-marine">{it.label}</h2>
                    {it.desc && <p className="mt-1 text-sm text-brume">{it.desc}</p>}
                  </div>
                  <span className="text-bordeaux transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {videos && videos.length > 0 && (
        <Section className="bg-ivoire pb-4 pt-4">
          <Container>
            <Reveal>
              <div className="mx-auto mb-10 max-w-2xl text-center">
                <Eyebrow center>En vidéo</Eyebrow>
                <h2 className="mt-5 text-3xl sm:text-4xl">Comprendre les traitements en quelques minutes</h2>
              </div>
            </Reveal>
            {/* v2.3 (G2/G5) : carte lecteur encadrée, titre + description intégrés À la
                carte. Les chips durée/audience de content.js ne sont PLUS AFFICHÉES
                (données jamais vérifiées — never invent data) ; la barre de titre du
                lecteur porte les métadonnées RÉELLES (oEmbed) à la place. */}
            {/* grid-cols-1 explicite = minmax(0,1fr) : sans lui, la colonne mobile prend
                le min-content du titre nowrap de la barre lecteur → débordement 390. */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {videos.map((v, i) => (
                <Reveal key={v.title} delay={(i % 2) * 0.08}>
                  <YouTubeEmbed url={v.url} title={v.title} captionTitle={v.title} caption={v.desc} />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <PageFaq path={path} />

      <InlineCTA />
    </>
  )
}
