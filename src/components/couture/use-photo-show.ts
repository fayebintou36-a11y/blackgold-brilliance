import { useEffect, useRef, useState } from 'react'

// Shared timing respects visibility, visitor interaction and motion preferences.
export function usePhotoShow(count: number, interval = 6500) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(true)
  const [visible, setVisible] = useState(false)
  const stage = useRef<HTMLElement>(null)
  const start = useRef<number | null>(null)
  const moved = useRef(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    const element = stage.current
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.15 })
    if (element) observer.observe(element)
    return () => { media.removeEventListener('change', update); observer.disconnect() }
  }, [])

  useEffect(() => {
    if (paused || reduced || !visible || count < 2) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(previous => previous + 1)
    }, interval)
    return () => window.clearInterval(timer)
  }, [paused, reduced, visible, count, interval])

  const current = count ? ((active % count) + count) % count : 0
  const step = (direction: number) => { setActive(previous => previous + direction); setPaused(true) }
  const select = (index: number) => {
    if (moved.current) return
    setActive(previous => previous + ((index - current + count + Math.floor(count / 2)) % count) - Math.floor(count / 2))
    setPaused(true)
  }
  const gestures = {
    onPointerDown: (event: React.PointerEvent<HTMLDivElement>) => { start.current = event.clientX; moved.current = false },
    onPointerUp: (event: React.PointerEvent<HTMLDivElement>) => {
      if (start.current !== null && Math.abs(event.clientX - start.current) > 40) {
        moved.current = true
        step(event.clientX < start.current ? 1 : -1)
      }
      start.current = null
    },
    onPointerCancel: () => { start.current = null },
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1) }
    },
  }
  return { active, current, paused, reduced, stage, step, select, setPaused, gestures }
}