import { MapPin, Home, CircleDollarSign } from 'lucide-react'
import Button from './Button.jsx'

const fields = [
  { name: 'location', label: 'Location', Icon: MapPin },
  { name: 'type', label: 'Type', Icon: Home },
  { name: 'price', label: 'Price Range', Icon: CircleDollarSign },
]

export default function SearchBar() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="relative mx-6 -mt-10 grid max-w-4xl gap-3 rounded-xl bg-sand p-4 shadow-lg md:mx-auto md:grid-cols-[1fr_1fr_1fr_auto] md:p-6"
    >
      {fields.map(({ name, label, Icon }) => (
        <label key={name} className="flex items-center gap-2 rounded-md bg-cream px-3 py-2.5">
          <input name={name} placeholder={label} aria-label={label}
                 className="w-full min-w-0 bg-transparent text-sm font-medium outline-none" />
          <Icon size={16} />
        </label>
      ))}
      <Button type="submit">Sign up</Button>
    </form>
  )
}
