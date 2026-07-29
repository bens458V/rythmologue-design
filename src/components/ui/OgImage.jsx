import { Helmet } from 'react-helmet-async'

/**
 * og:image global (D4, run fonctionnel 29/07) : Seo.jsx pose title/description/
 * canonical/og:title mais jamais og:image — tout partage social sortait sans visuel.
 * Seo.jsx et App.jsx sont GELÉS (SHA-256 contrôlés) → le tag vit ici, monté par
 * Navbar (présent sur toutes les routes via le layout). Helmet fusionne avec les
 * métas de Seo.jsx sans conflit (aucun autre og:image dans l'app).
 * Visuel : la photo hero/portrait déjà servie telle quelle depuis public/
 * (aucune nouvelle image, URL stable non hashée par Vite). 719×1080 mesurés.
 */
export default function OgImage() {
  return (
    <Helmet>
      <meta property="og:image" content="https://www.rythmologue.fr/dr_photo.jpeg" />
      <meta property="og:image:width" content="719" />
      <meta property="og:image:height" content="1080" />
      <meta property="og:image:type" content="image/jpeg" />
    </Helmet>
  )
}
