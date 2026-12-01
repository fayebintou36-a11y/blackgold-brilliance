import { createFileRoute } from '@tanstack/react-router'
import { EmploymentVision } from '@/components/couture/employment-vision'
import { Site, AppointmentBand, pageHead } from '@/components/couture/site'
export const Route=createFileRoute('/services')({head:()=>pageHead('Nos services','Couture sur mesure, retouches, tenues de cérémonie et conseils en style chez Omar Wally Fashion.'),component:Services})
function Services(){return <Site><EmploymentVision/><AppointmentBand/></Site>}
