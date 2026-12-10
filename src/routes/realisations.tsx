import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Expand, Facebook, Instagram, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Site, AppointmentBand } from '@/components/couture/site'
import { useCreations } from '@/components/couture/collections'
import { usePageText } from '@/components/couture/editable-text'
import { PhotoLightbox } from '@/components/couture/photo-lightbox'
import celebrationFilm from '@/assets/realisations/realisations-gendarmerie.mp4.asset.json'
import celebrationPoster from '@/assets/realisations/realisations-gendarmerie-affiche-elegante.jpg.asset.json'

const SITE = 'https://omarwallyfashion.com'
const TITLE = 'Omar Wally Fashion — 20 ans de l’intégration du personnel féminin dans la Gendarmerie nationale'
const DESCRIPTION = 'Omar Wally Fashion a confectionné les tenues portées lors de la célébration des 20 ans de l’intégration du personnel féminin dans la Gendarmerie nationale du Sénégal.'

export const Route = createFileRoute('/realisations')({
  head: () => ({
    meta: [
      { title: TITLE }, { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE }, { property: 'og:description', content: DESCRIPTION },
      { property: 'og:type', content: 'article' }, { property: 'og:url', content: `${SITE}/realisations` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: `${SITE}/realisations` }],
  }),
  component: Realisations,
})

const P1 = 'À l’occasion de la célébration des 20 ans de l’intégration du personnel féminin dans la Gendarmerie nationale du Sénégal, Omar Wally Fashion a apporté son savoir-faire à cet événement symbolique à travers la confection de tenues élégantes et soigneusement travaillées.'
const P2 = 'Entre exigence, précision, élégance et valorisation du savoir-faire sénégalais, cette réalisation illustre notre engagement à accompagner les événements institutionnels et les grandes occasions avec des créations à la hauteur de leur importance.'

function Realisations() {
  const photos = useCreations('realisations')
  const main = photos.find((p) => p.featured) ?? photos[0]
  const items = photos.map((p) => ({ ...p, alt: `${p.name} — tenue confectionnée par Omar Wally Fashion, célébration des 20 ans du personnel féminin de la Gendarmerie nationale` }))
  const [selected, setSelected] = useState<number | null>(null)
  const [filter, setFilter] = useState('Tout')
  const categories = ['Tout', ...Array.from(new Set(photos.map((p) => p.category).filter(Boolean)))]
  const visible = items.filter((p) => filter === 'Tout' || p.category === filter)
  const eyebrow = usePageText('accroche', 'Nos réalisations d’exception')
  const title = usePageText('titre', 'Omar Wally Fashion au cœur d’un événement historique')
  const intro = usePageText('introduction', '20 ans de l’intégration du personnel féminin dans la Gendarmerie nationale du Sénégal')
  const text = usePageText('texte', P1)
  const text2 = usePageText('texte-secondaire', P2)
  const url = `${SITE}/realisations`
  const share = encodeURIComponent(`${TITLE} ${url}`)
  async function instagram() {
    if (navigator.share) { try { await navigator.share({ title: TITLE, url }) } catch { /* annulé */ } return }
    await navigator.clipboard?.writeText(url); window.alert('Lien copié : collez-le dans votre story ou publication Instagram.')
  }
  return <Site>
    <section className="exception-hero">
      <div className="exception-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="exception-occasion">{intro}</p>
        <div className="exception-rule" aria-hidden="true" />
        <p>{text}</p>
        <p>{text2}</p>
        <p className="exception-signature">OMAR WALLY FASHION — <em>L’élégance dans chaque détail.</em></p>
        <div className="exception-share" aria-label="Partager cette réalisation">
          <span>PARTAGER</span>
          <a href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener noreferrer" aria-label="Partager sur WhatsApp"><MessageCircle size={17} /></a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Partager sur Facebook"><Facebook size={17} /></a>
          <button type="button" onClick={() => void instagram()} aria-label="Partager sur Instagram"><Instagram size={17} /></button>
        </div>
      </div>
      {main && <Button className="exception-main" aria-label={`Agrandir ${main.name}`} onClick={() => { setFilter('Tout'); setSelected(items.findIndex((i) => i.image === main.image)) }}>
        <img src={main.image} alt={`${main.name} — tenue confectionnée par Omar Wally Fashion`} width={810} height={1080} fetchPriority="high" decoding="async" />
        <span className="exception-frame" aria-hidden="true" />
        <span className="exception-caption">{main.name}</span>
      </Button>}
    </section>
    <section className="exception-film" aria-labelledby="celebration-film-title">
      <div className="exception-film-copy">
        <span className="eyebrow">Le film de l’événement</span>
        <h2 id="celebration-film-title">Les femmes de la Gendarmerie, <em>les 20 ans, ça se fête.</em></h2>
        <p>Revivez l’ambiance de cet anniversaire exceptionnel et découvrez les tenues Omar Wally Fashion portées pendant la célébration, entre élégance, fierté et savoir-faire sénégalais.</p>
        <div className="exception-film-meta" aria-label="Informations sur la vidéo"><span>20 ans</span><span>Film · 32 secondes</span></div>
      </div>
      <div className="exception-film-stage">
        <span className="exception-film-index" aria-hidden="true">FILM — 01</span>
        <div className="exception-film-frame">
          <video controls playsInline preload="metadata" width={576} height={1024} poster={celebrationPoster.url} aria-label="Film de la célébration des 20 ans de l’intégration du personnel féminin dans la Gendarmerie nationale du Sénégal">
            <source src={celebrationFilm.url} type="video/mp4" />
            Votre navigateur ne peut pas lire cette vidéo. <a href={celebrationFilm.url}>Ouvrir le film de la célébration</a>.
          </video>
        </div>
        <p className="exception-film-caption"><span>OMAR WALLY FASHION</span>L’élégance dans chaque détail.</p>
      </div>
    </section>
    <section className="editorial-section exception-gallery-section">
      <div className="section-heading"><span className="eyebrow">La galerie</span><h2>Les tenues, les détails, l’événement</h2></div>
      {categories.length > 2 && <div className="filters" aria-label="Catégories">{categories.map((c) => <Button key={c} variant="ghost" className="filter-button" aria-pressed={filter === c} onClick={() => { setFilter(c); setSelected(null) }}>{c}</Button>)}</div>}
      <div className="exception-grid">{visible.map((p, i) => <figure key={p.id ?? p.image} className="exception-tile" style={{ animationDelay: `${(i % 6) * 70}ms` }}>
        <Button className="exception-tile-button" aria-label={`Agrandir ${p.name}`} onClick={() => setSelected(i)}><img src={p.image} alt={p.alt} loading="lazy" decoding="async" /><Expand className="exception-expand" size={18} /></Button>
        <figcaption><span>{p.category}</span>{p.name}</figcaption>
      </figure>)}</div>
      {photos.length === 0 && <p className="prose-copy py-12">Les photographies de cette réalisation seront présentées prochainement.</p>}
      <p className="exception-note">Omar Wally Fashion est une maison de couture indépendante ; cette page présente les tenues confectionnées par la maison pour cet événement.</p>
    </section>
    <AppointmentBand />
    <PhotoLightbox items={visible.map((p) => ({ name: p.name, category: p.category, image: p.image, description: p.description }))} selected={selected} onClose={() => setSelected(null)} onSelect={setSelected} />
  </Site>
}
