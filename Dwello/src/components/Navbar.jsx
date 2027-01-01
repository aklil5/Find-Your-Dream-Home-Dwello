import { useState } from 'react'
import { Search, User, Menu, X} from 'lucide-react'
import Dwello from '../../public/favicon.png'
import Button from './Button.jsx'

const links = ['Home', 'Service', 'Agents', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false) // mobile menu

  return (
    <header className="mx-auto max-w-6xl px-6 py-5">
      <nav className="flex items-center justify-between">
        <a href="#" >
          <img src={Dwello} alt="Modern house" className="h-20 w-20 object-contain"/>
        </a>

        <ul className="hidden gap-10 text-sm font-semibold md:flex">
          {links.map((link) => (
            <li key={link}><a href="#" className="hover:opacity-60">{link}</a></li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <button aria-label="Search"><Search size={18} /></button>
          <button aria-label="Account"><User size={18} /></button>
          <Button>Sign up</Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="mt-4 flex flex-col gap-4 font-semibold md:hidden">
          {links.map((link) => <a key={link} href="#">{link}</a>)}
          <Button>Sign up</Button>
        </div>
      )}
    </header>
  )
}
