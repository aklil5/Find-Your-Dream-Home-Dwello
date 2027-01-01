import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import SearchBar from './components/SearchBar.jsx'
import About from './components/About.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'

export default function App() {
  return (
    <>
      {/* Task 1 */}
      <div className="bg-cream">
        <Navbar />
        <Hero />
      </div>
      <SearchBar />

      {/* Task 2 */}
      <About />
      <WhyChooseUs />
    </>
  )
}
