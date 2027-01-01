import Button from './Button.jsx'

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pt-8 pb-20 md:grid-cols-[2fr_3fr]">
      <div>
        <h1 className="text-4xl leading-tight font-extrabold lg:text-5xl">
          Find Your <br /> Dream Home
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-6 font-medium">
          Explore our curated selection of exquisite properties meticulously
          tailored to your unique dream home vision
        </p>
        <Button className="mt-8">Sign up</Button>
      </div>
      <img src="/hero.jpg" alt="Modern three-storey house" className="w-full" />
    </section>
  )
}
