const genres = ['Hard Rock', 'Punk', 'Grunge']
const services = ['Live Gigs', 'Studio Sessions', 'Fill-ins', 'Tours']

export function Genres() {
  return (
    <section aria-labelledby="genres-heading" className="mt-14 grid gap-10 md:grid-cols-2">
      <div>
        <h2
          id="genres-heading"
          className="text-xs font-semibold uppercase tracking-[0.35em] text-blood"
        >
          Styles
        </h2>
        <ul className="mt-4 flex flex-col">
          {genres.map((genre) => (
            <li
              key={genre}
              className="border-b border-white/10 py-3 font-display text-4xl uppercase md:text-5xl"
            >
              {genre}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-[0.35em] text-blood">
          Hire me for
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {services.map((service) => (
            <li
              key={service}
              className="border border-blood px-4 py-2 text-sm font-semibold uppercase tracking-widest"
            >
              {service}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
