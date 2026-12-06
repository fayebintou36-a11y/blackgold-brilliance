import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { usePhotoShow } from './use-photo-show'
import { PhotoShowControls } from './photo-show-controls'
import { PhotoLightbox } from './photo-lightbox'
import d1 from '@/assets/defile/defile-1.jpeg.asset.json'
import d2 from '@/assets/defile/defile-2.jpeg.asset.json'
import d3 from '@/assets/defile/defile-3.jpeg.asset.json'
import d4 from '@/assets/defile/defile-4.jpeg.asset.json'
import d5 from '@/assets/defile/defile-5.jpeg.asset.json'
import d6 from '@/assets/defile/defile-6.jpeg.asset.json'
import d7 from '@/assets/defile/defile-7.jpeg.asset.json'
import d8 from '@/assets/defile/defile-8.jpeg.asset.json'
import d9 from '@/assets/defile/defile-9.jpeg.asset.json'
import d10 from '@/assets/defile/defile-10.jpeg.asset.json'
import d11 from '@/assets/defile/defile-11.jpeg.asset.json'
import d12 from '@/assets/defile/defile-12.jpeg.asset.json'
import d13 from '@/assets/defile/defile-13.jpeg.asset.json'
import d14 from '@/assets/defile/defile-14.jpeg.asset.json'
import d15 from '@/assets/defile/defile-15.jpeg.asset.json'
import d16 from '@/assets/defile/defile-16.jpeg.asset.json'
import d17 from '@/assets/defile/defile-17.jpeg.asset.json'
import d18 from '@/assets/defile/defile-18.jpeg.asset.json'
import d19 from '@/assets/defile/defile-19.jpeg.asset.json'
import d20 from '@/assets/defile/defile-20.jpeg.asset.json'

export type RunwayLook={src:string;title:string;alt:string}
export const runwayLooks: RunwayLook[] = [
  { src: d1.url, title: 'Grand boubou noir', alt: 'Homme en grand boubou noir à motifs géométriques dorés et blancs' },
  { src: d2.url, title: 'Bazin noir brodé or', alt: 'Femme en boubou bazin noir brodé d’or, bras ouverts' },
  { src: d3.url, title: 'Duo cérémonie', alt: 'Deux hommes en grands boubous violet et ivoire brodés' },
  { src: d4.url, title: 'Corail brodé', alt: 'Femme en boubou corail à plastron brodé' },
  { src: d5.url, title: 'Le défilé', alt: 'Mannequins en tenues sénégalaises colorées lors d’un défilé' },
  { src: d6.url, title: 'Envol noir et or', alt: 'Femme en boubou noir brodé d’or, manches déployées' },
  { src: d7.url, title: 'Corail en mouvement', alt: 'Femme en boubou corail aux larges manches déployées' },
  { src: d8.url, title: 'Couple signature', alt: 'Couple en boubous noirs brodés d’or assortis' },
  { src: d9.url, title: 'Blanc et or', alt: 'Femme en boubou blanc à broderies dorées' },
  { src: d10.url, title: 'Duo ivoire', alt: 'Couple en tenues blanches brodées assorties' },
  { src: d11.url, title: 'Blanc de scène', alt: 'Femme en boubou blanc brodé d’or sur scène' },
  { src: d12.url, title: 'Duo bazin noir et or', alt: 'Couple en boubous bazin noir brodés d’or' },
  { src: d13.url, title: 'Le fondateur en ivoire', alt: 'Omar Diouf en grand boubou ivoire brodé' },
  { src: d14.url, title: 'Or et ivoire', alt: 'Deux femmes en tenues dorée et ivoire brodées' },
  { src: d15.url, title: 'Corail royal', alt: 'Femme en boubou corail entièrement brodé' },
  { src: d16.url, title: 'Couleurs du Sénégal', alt: 'Mannequins en tenues vertes, rouges et jaunes' },
  { src: d17.url, title: 'Élégance ivoire et noir', alt: 'Femme en robe longue beige et noire' },
  { src: d18.url, title: 'Ivoire et or', alt: 'Homme en grand boubou blanc aux motifs dorés' },
  { src: d19.url, title: 'Mariés en bazin', alt: 'Couple en tenues dorée et blanche brodées' },
  { src: d20.url, title: 'Noir majestueux', alt: 'Homme en grand boubou noir assis dans un salon' },
]

export function Runway3D({items=runwayLooks,eyebrow='LE DÉFILÉ',title='Sur le podium Omar Wally',copy='Le mouvement révèle la coupe. La lumière révèle la broderie.'}:{items?:RunwayLook[];eyebrow?:string;title?:string;copy?:string}={}) {
  const show = usePhotoShow(items.length)
  const [selected, setSelected] = useState<number | null>(null)
  const active = show.current
  const n = items.length
  if (!n) return null

  return (
    <section ref={show.stage} className="runway-section couture-show" aria-label={title}>
      <div className="runway-head">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <div className="runway-stage" {...show.gestures}>
        <div className="runway-floor" aria-hidden="true" />
        {items.map((l, i) => {
          let off = i - active
          if (off > n / 2) off -= n
          if (off < -n / 2) off += n
          const abs = Math.abs(off)
          return (
            <Button variant="ghost"
              key={l.src}
              type="button"
              className={`runway-card${off === 0 ? ' is-active' : ''}`}
              style={{
                transform: `translateX(${off * 78}%) translateZ(${-abs * 180}px) rotateY(${off * -14}deg)`,
                opacity: abs > 2 ? 0 : 1 - abs * 0.22,
                zIndex: 20 - abs,
                pointerEvents: abs > 2 ? 'none' : undefined,
              }}
              aria-label={`Afficher ${l.title}`}
              aria-current={off === 0}
              tabIndex={abs > 2 ? -1 : 0}
              onClick={() => show.select(i)}
            >
              <img src={l.src} alt={l.alt} loading={abs < 2 ? 'eager' : 'lazy'} decoding="async" draggable={false} />
              <span className="runway-shine" aria-hidden="true" />
            </Button>
          )
        })}
      </div>
      <PhotoShowControls items={items} current={active} paused={show.paused} reduced={show.reduced} onStep={show.step} onSelect={show.select} onPause={() => show.setPaused(p => !p)} onExpand={() => { show.setPaused(true); setSelected(active) }} />
      <PhotoLightbox items={items.map(item => ({ name: item.title, image: item.src, category: 'Omar Wally Fashion' }))} selected={selected} onClose={() => setSelected(null)} onSelect={setSelected} />
    </section>
  )
}
