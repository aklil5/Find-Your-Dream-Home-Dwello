import { MapPin, BedDouble, Scan } from 'lucide-react'
import Button from './Button.jsx'

const homes = [
  { image: '/H1.png', city: 'San Francisco, California', rooms: 4, area: '3,500', price: '$2,500,000' },
  { image: '/H2.png', city: 'Beverly Hills, California', rooms: 3, area: '1,500', price: '$850,000' },
  { image: '/H3.png', city: 'Palo Alto, California', rooms: 6, area: '4,000', price: '$3,700,000' },
]

export default function Residences() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-4 pb-28">
      <h2 className="text-center text-3xl font-extrabold">Our Popular Residences</h2>
      <div className="mx-auto mt-12 grid max-w-sm gap-11 md:max-w-none md:grid-cols-3 md:gap-6 lg:gap-11">
        {homes.map((home) => (
          <article key={home.city} className="flex flex-col overflow-hidden rounded-xl bg-sand shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
            <img src={home.image} alt={`House in ${home.city}`} className="aspect-[183/171] w-full object-cover" />
            <div className="flex flex-1 flex-col p-4">
              <h3 className="flex items-center gap-1.5 text-[15px] font-bold">
                <MapPin size={18} fill="currentColor" className="shrink-0 [&>circle]:fill-sand" /> {home.city}
              </h3>
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[13px] font-medium">
                <span className="flex items-center gap-1.5">
                  <BedDouble size={18} className="rounded bg-cream p-0.5" /> {home.rooms} Rooms
                </span>
                <span className="flex items-center gap-1.5">
                  <Scan size={18} className="rounded bg-cream p-0.5" /> {home.area} sq ft
                </span>
              </div>
              <div className="mt-auto flex items-end justify-between pt-4">
                <Button className="px-4! py-2! text-xs!">Sign up</Button>
                <p className="text-lg font-bold">{home.price}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
