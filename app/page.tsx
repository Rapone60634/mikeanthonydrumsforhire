import { Hero } from '@/components/hero'
import { Genres } from '@/components/genres'
import { Contact } from '@/components/contact'
import { Video } from '@/components/video'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-6 py-10 md:px-10 md:py-16">
      <Hero />
      <Video />
      <Genres />
      <Contact />
      <footer className="mt-16 border-t border-blood/30 pt-6 text-xs uppercase tracking-[0.3em] text-white/50">
        {'Mike Anthony · Drums'}
      </footer>
    </main>
  )
}
