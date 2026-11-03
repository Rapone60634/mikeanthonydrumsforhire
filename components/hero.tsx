import Image from 'next/image'

export function Hero() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-blood">
        <span className="relative flex size-2.5" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-blood opacity-75" />
          <span className="relative inline-flex size-2.5 rounded-full bg-blood" />
        </span>
        Available for gigs
      </div>

      <div>
        <h1 className="font-display text-7xl uppercase leading-[0.85] tracking-tight text-balance sm:text-8xl md:text-9xl">
          Mike
          <br />
          <span className="text-blood">Anthony</span>
        </h1>
        <p className="mt-5 font-display text-2xl uppercase tracking-wide text-white/90 md:text-3xl">
          Pro Drummer
        </p>
      </div>

      <figure className="relative overflow-hidden border-2 border-blood">
        <Image
          src="/images/drum-kit.jpg"
          alt="Mike Anthony's red drum kit with cymbals, in a high-contrast posterized style"
          width={1209}
          height={686}
          priority
          className="h-auto w-full"
        />
      </figure>

      <p className="max-w-2xl text-lg leading-relaxed text-white/80 text-pretty">
        Hard-hitting, in-the-pocket drums for bands that play loud. Live shows, studio
        sessions, fill-ins, and tours — I show up prepared, on time, and ready to drive the
        room.
      </p>
    </header>
  )
}
