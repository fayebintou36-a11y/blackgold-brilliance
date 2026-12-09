import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import guests from '@/assets/realisations/gendarmerie-7.jpeg.asset.json'
import group from '@/assets/realisations/gendarmerie-3.jpeg.asset.json'
import suit from '@/assets/realisations/gendarmerie-1.jpeg.asset.json'
import embroidery from '@/assets/realisations/gendarmerie-4.jpeg.asset.json'
import silhouettes from '@/assets/realisations/gendarmerie-6.jpeg.asset.json'
import reception from '@/assets/realisations/gendarmerie-8.jpeg.asset.json'
import ceremony from '@/assets/realisations/gendarmerie-9.jpeg.asset.json'
import portrait from '@/assets/realisations/gendarmerie-10.jpeg.asset.json'
import trio from '@/assets/realisations/gendarmerie-11.jpeg.asset.json'
import duo from '@/assets/realisations/gendarmerie-12.jpeg.asset.json'
import guests2 from '@/assets/realisations/gendarmerie-13.jpeg.asset.json'

const occasion = 'Dans le cadre de la célébration des 20 ans de l’intégration du personnel féminin dans la Gendarmerie nationale'

const photos = [
  { source: guests, alt: 'Deux invités en tenues bleu marine lors de la célébration', width: 810, height: 1080 },
  { source: group, alt: 'Photographie de groupe présentant les tenues féminines brodées et un costume masculin', width: 810, height: 1080 },
  { source: suit, alt: 'Costume masculin bleu marine avec détails dorés', width: 716, height: 1080 },
  { source: embroidery, alt: 'Tenue féminine bleu marine aux broderies dorées', width: 604, height: 1080 },
  { source: silhouettes, alt: 'Deux silhouettes féminines en tenues bleu marine et dorées', width: 607, height: 1080 },
  { source: reception, alt: 'Photographie de groupe pendant la réception', width: 810, height: 1080 },
  { source: ceremony, alt: 'Photographie de groupe lors de la cérémonie', width: 1009, height: 1080 },
  { source: portrait, alt: 'Portrait de groupe devant le décor de la célébration', width: 810, height: 1080 },
  { source: trio, alt: 'Deux femmes en robes bleu marine à ceinture dorée et un homme en costume gris', width: 810, height: 1080 },
  { source: duo, alt: 'Deux femmes en robes bleu marine brodées d’or devant le décor de la cérémonie', width: 607, height: 1080 },
  { source: guests2, alt: 'Un gendarme en uniforme, un homme en costume et une femme en robe bleu marine brodée d’or', width: 810, height: 1080 },
]

export function HomePhotos() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(true)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (paused || reduced) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(previous => (previous + 1) % photos.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [paused, reduced])
  return <>
    <div className="home-photo-stage" aria-label={occasion}>
      {photos.map((photo, index) => <img key={photo.source.url} className={`hero-image scene-photo${active === index ? ' scene-photo-active' : ''}`} src={photo.source.url} alt={`${photo.alt} — 20 ans de l’intégration du personnel féminin dans la Gendarmerie nationale`} aria-hidden={active !== index} width={photo.width} height={photo.height} fetchPriority={index === 0 ? 'high' : 'auto'} />)}
      <span className="couture-frame" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="couture-seam" aria-hidden="true" />
      <div className="couture-label home-event-label" aria-live={paused || reduced ? 'polite' : 'off'}>
        <span className="couture-label-number">{String(active + 1).padStart(2, '0')}<small> / {String(photos.length).padStart(2, '0')}</small></span>
        <span className="couture-label-text"><em>Une réalisation d’exception</em><span>{occasion}</span></span>
        {!reduced && !paused && <span className="couture-progress" key={`p${active}`} aria-hidden="true" />}
      </div>
    </div>
    <div className="home-photo-controls" aria-label="Choisir une photo">
      <Button variant="ghost" size="icon" className="home-photo-pause" aria-label="Photo précédente" title="Photo précédente" onClick={() => { setActive(previous => (previous - 1 + photos.length) % photos.length); setPaused(true) }}><ChevronLeft size={16} /></Button>
      {!reduced && <Button variant="ghost" size="icon" className="home-photo-pause" aria-label={paused ? 'Reprendre le défilement' : 'Mettre le défilement en pause'} title={paused ? 'Reprendre le défilement' : 'Mettre le défilement en pause'} onClick={() => setPaused(previous => !previous)}>{paused ? <Play size={14} /> : <Pause size={14} />}</Button>}
      <Button variant="ghost" size="icon" className="home-photo-pause" aria-label="Photo suivante" title="Photo suivante" onClick={() => { setActive(previous => (previous + 1) % photos.length); setPaused(true) }}><ChevronRight size={16} /></Button>
    </div>
  </>
}