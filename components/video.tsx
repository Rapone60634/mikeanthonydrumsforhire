import Image from 'next/image'
import { Play } from 'lucide-react'

const VIDEO_URL = 'https://www.facebook.com/share/v/1CfUrW6MYn/'

export function Video() {
  return (
    <section aria-labelledby="video-heading" className="mt-14">
      <h2
        id="video-heading"
        className="text-xs font-semibold uppercase tracking-[0.35em] text-blood"
      >
        See me play
      </h2>
      <a
        href={VIDEO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative mt-4 block aspect-video w-full overflow-hidden border-2 border-blood bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blood focus-visible:ring-offset-4 focus-visible:ring-offset-black"
      >
        <Image
          src="/images/drum-kit.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 960px, 100vw"
          className="object-cover opacity-40 grayscale transition duration-300 group-hover:scale-105 group-hover:opacity-60 group-hover:grayscale-0"
        />
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
          <span className="flex size-20 items-center justify-center rounded-full bg-blood text-white shadow-lg transition group-hover:scale-110 md:size-24">
            <Play className="ml-1 size-9 fill-current md:size-11" aria-hidden="true" />
          </span>
          <span className="font-display text-2xl uppercase md:text-4xl">Watch Mike play</span>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            {'Opens on Facebook'}
          </span>
        </span>
      </a>
    </section>
  )
}
