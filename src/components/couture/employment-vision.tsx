import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Briefcase, GraduationCap, Cpu, Users } from 'lucide-react'
import e1 from '@/assets/emploi/emploi-1.jpeg.asset.json'
import e2 from '@/assets/emploi/emploi-2.jpeg.asset.json'
import e3 from '@/assets/emploi/emploi-3.jpeg.asset.json'
import e4 from '@/assets/emploi/emploi-4.jpeg.asset.json'
import e5 from '@/assets/emploi/emploi-5.jpeg.asset.json'
import e6 from '@/assets/emploi/emploi-6.jpeg.asset.json'
import e7 from '@/assets/emploi/emploi-7.jpeg.asset.json'

const pillars = [
  { Icon: Briefcase, title: 'Création d’emplois', copy: 'De nouveaux postes en atelier pour faire grandir la couture sénégalaise.' },
  { Icon: GraduationCap, title: 'Formation', copy: 'Des jeunes formés aux métiers de la couture et de la broderie.' },
  { Icon: Cpu, title: 'Broderie numérique', copy: 'Des machines à broder modernes au service du savoir-faire.' },
  { Icon: Users, title: 'Transmission', copy: 'Un métier transmis d’une génération à l’autre, au sein de l’atelier.' },
]
const photos = [
  { src: e5.url, alt: 'Équipe de jeunes en polos NVE réunis dans l’atelier', w: 996, h: 671 },
  { src: e7.url, alt: 'Jeunes en formation devant des machines à broder', w: 1080, h: 810 },
  { src: e1.url, alt: 'Atelier de broderie équipé de machines modernes', w: 1280, h: 960 },
  { src: e6.url, alt: 'Salle de formation avec plusieurs machines à broder', w: 1280, h: 960 },
  { src: e2.url, alt: 'Machine à broder à deux têtes et ses bobines de fil', w: 1280, h: 960 },
  { src: e3.url, alt: 'Broderie en cours sur un tissu blanc', w: 1280, h: 960 },
  { src: e4.url, alt: 'Machine à broder avec écran de commande', w: 1280, h: 960 },
]

function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return
  const el = e.currentTarget, r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
  el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`)
  el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`)
  el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`)
}
function untilt(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg')
}

export function EmploymentVision() {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return }
    const o = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { setVisible(true); o.disconnect() } }, { threshold: 0.1 })
    o.observe(el)
    return () => o.disconnect()
  }, [])
  return (
    <section ref={ref} className={`nve-section ${visible ? 'is-visible' : ''}`} aria-labelledby="nve-title">
      <div className="nve-orbs" aria-hidden="true"><span /><span /><span /></div>
      <div className="nve-top">
      <div className="nve-head">
        <span className="nve-eyebrow"><span className="nve-dot" />NOUVELLE VISION DE L’EMPLOI</span>
        <h2 id="nve-title">Créer des emplois,<br /><em>former les talents de demain.</em></h2>
        <p>Omar Wally Fashion s’engage pour l’emploi des jeunes : un atelier équipé de machines à broder modernes, où l’on forme, où l’on embauche, et où le savoir-faire sénégalais se transmet.</p>
      </div>
      <div className="nve-cube-wrap" aria-hidden="true">
        <div className="nve-cube">
          {[e5.url, e7.url, e1.url, e6.url, e2.url, e3.url].map((u, i) => <span key={u} className={`nve-face nve-face-${i + 1}`} style={{ backgroundImage: `url(${u})` }} />)}
        </div>
        <div className="nve-cube-shadow" />
      </div>
      </div>
      <div className="nve-pillars">
        {pillars.map((p, i) => (
          <article key={p.title} className="nve-pillar nve-tilt" onPointerMove={tilt} onPointerLeave={untilt} style={{ ['--d' as string]: `${i * 110}ms` }}>
            <span className="nve-icon"><p.Icon size={22} /></span>
            <span className="nve-num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.copy}</p>
          </article>
        ))}
      </div>
      <div className="nve-mosaic">
        {photos.map((p, i) => (
          <figure key={p.src} className={`nve-photo nve-tilt nve-photo-${i + 1}`} onPointerMove={tilt} onPointerLeave={untilt} style={{ ['--d' as string]: `${i * 90}ms` }}>
            <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <div className="nve-cta">
        <p>Vous souhaitez vous former ou rejoindre l’atelier ?</p>
        <Link to="/contact" className="nve-button">NOUS CONTACTER <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  )
}
