import { Container, Button, Reveal } from './primitives'
import { DOCTOLIB_URL, site } from '../../data/site'

export default function InlineCTA({ title = 'Besoin d’un avis spécialisé ?', sub }) {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <div className="grain grain-dark relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-xl2 bg-gradient-to-br from-bordeaux to-encre p-8 text-craie sm:flex-row sm:items-center sm:p-10">
            <div className="relative z-10">
              <h2 className="font-display text-2xl text-craie sm:text-3xl">{title}</h2>
              <p className="mt-2 text-sm text-craie/70">{sub || `${site.sector} · ${site.phones[0]}`}</p>
            </div>
            <Button href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" variant="invert" className="relative z-10 shrink-0">
              Prendre rendez-vous
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
