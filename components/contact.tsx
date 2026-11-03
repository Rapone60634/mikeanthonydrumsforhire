const EMAIL = 'tidrumguy@gmail.com'
const PHONE_DISPLAY = '801 690 9301'
const PHONE_HREF = '+18016909301'

export function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="mt-16 bg-blood px-6 py-10 text-ink md:px-10 md:py-12"
    >
      <h2
        id="contact-heading"
        className="font-display text-5xl uppercase leading-none md:text-7xl"
      >
        {"Let's make noise"}
      </h2>
      <p className="mt-3 max-w-md text-base font-medium">
        Need a drummer for a show, a record, or a run of dates? Get in touch.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={`mailto:${EMAIL}?subject=Drummer%20inquiry`}
          className="bg-ink px-6 py-4 text-center font-semibold uppercase tracking-widest text-white transition-colors hover:bg-ink/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {EMAIL}
        </a>
        <a
          href={`tel:${PHONE_HREF}`}
          className="border-2 border-ink px-6 py-4 text-center font-semibold uppercase tracking-widest transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
    </section>
  )
}
