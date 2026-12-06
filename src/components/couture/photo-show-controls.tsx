import { ChevronLeft, ChevronRight, Expand, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { RunwayLook } from './runway-3d'

export function PhotoShowControls({ items, current, paused, reduced, onStep, onSelect, onPause, onExpand }: {
  items: RunwayLook[]; current: number; paused: boolean; reduced: boolean
  onStep: (direction: number) => void; onSelect: (index: number) => void
  onPause: () => void; onExpand: () => void
}) {
  return <>
    <div className="show-caption-row">
      <div className="runway-caption" aria-live={paused || reduced ? 'polite' : 'off'}>
        <span>{String(current + 1).padStart(2, '0')} <i /> {String(items.length).padStart(2, '0')}</span>
        <strong key={current}>{items[current]?.title}</strong>
      </div>
      <div className="runway-controls">
        <Button variant="ghost" size="icon" onClick={() => onStep(-1)} aria-label="Tenue précédente" title="Tenue précédente"><ChevronLeft /></Button>
        {!reduced && <Button variant="ghost" size="icon" onClick={onPause} aria-label={paused ? 'Reprendre le défilé' : 'Mettre le défilé en pause'} title={paused ? 'Reprendre le défilé' : 'Mettre le défilé en pause'}>{paused ? <Play /> : <Pause />}</Button>}
        <Button variant="ghost" size="icon" onClick={() => onStep(1)} aria-label="Tenue suivante" title="Tenue suivante"><ChevronRight /></Button>
        <Button variant="ghost" size="icon" onClick={onExpand} aria-label="Agrandir la tenue" title="Agrandir la tenue"><Expand /></Button>
      </div>
    </div>
    <div className="show-contact-sheet" aria-label="Sélection des tenues">
      {items.map((item, index) => <Button variant="ghost" className="show-thumbnail" key={item.src} aria-label={`Choisir ${item.title}`} aria-pressed={index === current} onClick={() => onSelect(index)}><img src={item.src} alt="" loading="lazy" decoding="async" /><span>{String(index + 1).padStart(2, '0')}</span></Button>)}
    </div>
  </>
}