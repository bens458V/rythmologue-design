import { useParams, Link } from 'react-router-dom'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import { Button, Container, Section, Reveal } from '../components/ui/primitives'
import InlineCTA from '../components/ui/InlineCTA'
import YouTubeEmbed from '../components/ui/YouTubeEmbed'
import { articles, categoryLabel } from '../data/content'

/** Renders one body block from the structured article content. */
function Block({ b }) {
  switch (b.type) {
    case 'h2':
      return <h2 className="mt-12 font-display text-2xl text-marine sm:text-3xl">{b.text}</h2>
    case 'h3':
      return <h3 className="mt-8 font-display text-xl text-marine">{b.text}</h3>
    case 'list':
      return (
        <ul className="mt-5 space-y-2.5">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bordeaux" aria-hidden />
              <span className="font-sans text-[1.0625rem] leading-[1.65] text-ardoise">{it}</span>
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <figure className="my-10 border-l-2 border-bordeaux pl-6">
          <blockquote className="font-display text-2xl italic leading-snug text-bordeaux">{b.text}</blockquote>
          {b.cite && <figcaption className="mt-3 font-sans font-medium text-2xs uppercase tracking-eyebrow text-brume">— {b.cite}</figcaption>}
        </figure>
      )
    case 'tip': {
      // Astuce ordinaire = accent bordeaux ; astuce urgente = accent or (se distingue
      // sans virer au rouge/corail, proscrits par la charte). or-patine = AA sur ivoire.
      const urgent = b.tone === 'urgent'
      return (
        <aside className={`my-8 rounded-xl2 border p-6 ${urgent ? 'border-or/50 bg-or/8' : 'border-bordeaux/25 bg-bordeaux/5'}`}>
          {b.title && (
            <p className={`font-sans font-medium text-2xs uppercase tracking-eyebrow ${urgent ? 'text-or-patine' : 'text-bordeaux'}`}>{b.title}</p>
          )}
          <p className="mt-2 font-sans text-[1.0625rem] leading-[1.75] text-ardoise">{b.text}</p>
        </aside>
      )
    }
    case 'video':
      // v2.3 (G2) : légende intégrée à la carte lecteur. L'id vient du gelé content.js ;
      // s'il n'est pas dans YT_META (vidéo héritée non vérifiée), pas de barre de titre.
      return (
        <div className="my-8">
          <YouTubeEmbed url={b.videoId} title={b.caption || ''} caption={b.caption} />
        </div>
      )
    case 'cta':
      // Lien de rendez-vous pose dans le fil du texte, sur un motif Doctolib precis
      // (le bouton de bas de page, lui, ouvre l'agenda general).
      return (
        <div className="mt-5">
          {b.text && (
            <p className="font-sans text-[1.0625rem] leading-[1.75] text-ardoise">{b.text}</p>
          )}
          <Button
            href={b.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            className="mt-3"
          >
            {b.label}
          </Button>
        </div>
      )
    case 'p':
    default:
      return <p className="mt-5 font-sans text-[1.0625rem] leading-[1.75] text-ardoise">{b.text}</p>
  }
}

export default function Article() {
  const { slug } = useParams()
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return (
      <Section className="pt-40 pb-24 text-center">
        <Container>
          <p className="eyebrow justify-center">Article introuvable</p>
          <h1 className="mt-5 text-3xl">Cet article n’existe pas ou a été déplacé.</h1>
          <Link to="/blog" className="link-underline mt-6 inline-block text-sm font-semibold text-bordeaux">← Retour au blog</Link>
        </Container>
      </Section>
    )
  }

  return (
    <>
      <Seo
        path={`/blog/${article.slug}`}
        /* seoTitle : titre du resultat Google quand il doit differer du titre de l'article. */
        title={article.seoTitle || article.title}
        description={article.excerpt}
      />

      <PageHero
        variant="resolved"
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: categoryLabel(article.category) }]}
        eyebrow={categoryLabel(article.category)}
        title={article.title}
        answer={article.excerpt}
      />

      <Section className="py-14">
        <Container className="mx-auto max-w-reading">
          <p className="mb-8 font-sans font-medium text-2xs uppercase tracking-eyebrow text-brume">
            {article.author} · {article.read} · {article.date}
          </p>
          <Reveal>
            <div>
              {article.body.map((b, i) => (
                <Block key={i} b={b} />
              ))}
            </div>
          </Reveal>
          <p className="mt-12 text-sm text-brume">
            Cet article est informatif et ne remplace pas une consultation médicale.
          </p>
          <Link to="/blog" className="link-underline mt-6 inline-block text-sm font-semibold text-bordeaux">← Tous les articles</Link>
        </Container>
      </Section>

      <InlineCTA title="Une question sur votre cœur ?" sub="Consultation rapide · examens complets · prise en charge personnalisée" />
    </>
  )
}
