import { createFileRoute, Link } from '@tanstack/react-router'
import { Phone, ArrowUpRight, MessageCircle, Scissors, CalendarDays } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Site, pageHead } from '@/components/couture/site'
import { EditableText } from '@/components/couture/editable-text'
import logo from '@/assets/omar-wally-logo.jpeg.asset.json'
export const Route=createFileRoute('/contact')({head:()=>pageHead('Contact','Contactez Omar Wally Fashion au 77 373 53 70 pour échanger sur votre projet de couture.'),component:Contact})
function Contact() {
  return <Site>
    <section className="contact-editorial" aria-labelledby="contact-title">
      <div className="contact-opening">
        <span className="eyebrow">CONTACT · OMAR WALLY FASHION</span>
        <h1 id="contact-title"><EditableText section="titre">Parlons de votre prochaine tenue.</EditableText></h1>
        <p className="contact-introduction"><EditableText section="introduction">Une question, une idée, une occasion à célébrer ? Donnons ensemble une forme à vos envies.</EditableText></p>
        <div className="contact-signature"><Scissors size={22} strokeWidth={1}/><span>Une conversation.<br/><em>Le début d’une création.</em></span></div>
        <p className="contact-personal-note">Du choix du tissu à la dernière broderie, chaque détail commence par vous.</p>
        <Button variant="coutureOutline" asChild className="contact-gallery-link"><Link to="/creations">DÉCOUVRIR NOS CRÉATIONS <ArrowUpRight/></Link></Button>
      </div>
      <div className="contact-conversation">
        <div className="contact-brand"><img src={logo.url} width={72} height={72} alt="Logo Omar Wally Fashion"/><div><h2>Échangeons.</h2><p>Couture 100 % sénégalaise</p></div></div>
        <Button variant="ghost" asChild className="contact-channel"><a href="tel:+221773735370"><span className="contact-channel-icon"><Phone/></span><span className="contact-channel-copy"><small>APPELEZ-NOUS</small><strong>77 373 53 70</strong><span>Parlons de votre projet de vive voix.</span></span><ArrowUpRight className="contact-channel-arrow"/></a></Button>
        <Button variant="ghost" asChild className="contact-channel contact-channel-whatsapp"><a href="https://wa.me/221773735370?text=Bonjour%20Omar%20Wally%20Fashion%2C%20je%20souhaite%20discuter%20d%27une%20tenue." target="_blank" rel="noopener noreferrer"><span className="contact-channel-icon"><MessageCircle/></span><span className="contact-channel-copy"><small>ÉCRIVEZ-NOUS</small><strong>Sur WhatsApp</strong><span>Vos envies, vos inspirations, vos photos.</span></span><ArrowUpRight className="contact-channel-arrow"/></a></Button>
        <Button variant="ghost" asChild className="contact-channel"><Link to="/rendez-vous"><span className="contact-channel-icon"><CalendarDays/></span><span className="contact-channel-copy"><small>VOTRE PROCHAINE CRÉATION</small><strong>Prenons rendez-vous</strong><span>Un échange autour de votre tenue.</span></span><ArrowUpRight className="contact-channel-arrow"/></Link></Button>
      </div>
    </section>
  </Site>
}
