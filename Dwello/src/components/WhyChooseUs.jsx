import { MapPin, UserCog, ClipboardList, Handshake } from 'lucide-react'

const cards = [
  { Icon: MapPin, title: 'Expert Guidance', text: "Benefit from our team's seasoned expertise for a smooth buying experience" },
  { Icon: UserCog, title: 'Personalized Service', text: 'Our services adapt to your unique needs, making your journey stress-free' },
  { Icon: ClipboardList, title: 'Transparent Process', text: 'Stay informed with our clear and honest approach to buying your home' },
  { Icon: Handshake, title: 'Exceptional Support', text: 'Providing peace of mind with our responsive and attentive customer service' },
]

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20 text-center">
      <h2 className="text-2xl font-extrabold">Why Choose Us</h2>
      <p className="mx-auto mt-3 max-w-md text-sm font-semibold">
        Elevating Your Home Buying Experience with Expertise, Integrity, and Unmatched Personalized Service
      </p>
      <div className="mt-10 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ Icon, title, text }) => (
          <article key={title} className="rounded-xl bg-sand p-3 shadow-md">
            <div className="inline-block rounded-md bg-cream p-2"><Icon /></div>
            <h3 className="mt-4 text-sm font-bold">{title}</h3>
            <p className="mt-2 text-xs leading-5 font-medium">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
