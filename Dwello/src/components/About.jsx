const stats = [
  ['8K+', 'Houses Available'],
  ['6K+', 'Houses Sold'],
  ['2K+', 'Trusted Agents'],
]

export default function About() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-2">
      <img src="/house.jpg" alt="House with a pool at sunset"
           className="aspect-[10/7] w-full rounded-xl object-cover" />
      <div>
        <h2 className="text-2xl leading-snug font-extrabold lg:text-3xl">
          We Help You To Find <br /> Your Dream Home
        </h2>
        <p className="mt-5 text-sm leading-6 font-medium">
          From cozy cottages to luxurious estates, our dedicated team guides you
          through every step of the journey, ensuring your dream home becomes a reality
        </p>
        <dl className="mt-8 flex justify-between gap-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs font-semibold">{label}</dt>
              <dd className="text-3xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
