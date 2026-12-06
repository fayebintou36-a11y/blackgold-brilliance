import { useState } from 'react'
import { Scissors } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePhotoShow } from './use-photo-show'
import { PhotoShowControls } from './photo-show-controls'
import { PhotoLightbox } from './photo-lightbox'
import type { RunwayLook } from '@/components/couture/runway-3d'

// Rotating "atelier rack": photos hang on a 3D ring like garments on a couture rail.
export function AtelierCarousel({ items }: { items: RunwayLook[] }) {
  const n = items.length
  const show = usePhotoShow(n, 7000)
  const [selected, setSelected] = useState<number | null>(null)
  const { active, current } = show
  if (!n) return null
  const step = 360 / n
  return (
    <section ref={show.stage} className="atelier-ring-section couture-show" aria-label="Galerie 3D de l’atelier">
      <div className="runway-head">
        <p className="eyebrow">LE PORTANT DE L’ATELIER</p>
        <h2>Les silhouettes <em>de la maison.</em></h2>
        <p>Bazin, broderies et lignes de caractère. L’élégance sénégalaise dans toute sa diversité.</p>
      </div>
      <div className="atelier-ring-stage" {...show.gestures}>
        <div className="atelier-rail" aria-hidden="true"><Scissors size={16} /></div>
        <div className="atelier-ring" style={{ transform: `translateZ(calc(var(--ring-r) * -1)) rotateY(${-active * step}deg)` }}>
          {items.map((l, i) => (
            <Button variant="ghost" key={l.src} type="button" className={`atelier-garment${i === current ? ' is-active' : ''}`}
              style={{ transform: `rotateY(${i * step}deg) translateZ(var(--ring-r))` }}
              aria-label={`Afficher ${l.title}`} aria-current={i === current}
              tabIndex={i === current ? 0 : -1}
              onClick={() => show.select(i)}>
              <span className="atelier-hanger" aria-hidden="true" />
              <img src={l.src} alt={l.alt} loading="lazy" decoding="async" draggable={false} />
            </Button>
          ))}
        </div>
        <div className="atelier-floor" aria-hidden="true" />
      </div>
      <PhotoShowControls items={items} current={current} paused={show.paused} reduced={show.reduced} onStep={show.step} onSelect={show.select} onPause={() => show.setPaused(p => !p)} onExpand={() => { show.setPaused(true); setSelected(current) }} />
      <PhotoLightbox items={items.map(item => ({ name: item.title, image: item.src, category: 'Omar Wally Fashion' }))} selected={selected} onClose={() => setSelected(null)} onSelect={setSelected} />
    </section>
  )
}
