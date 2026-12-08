import { useSiteData } from '../../hooks/useSiteData'
import { MaskImage, Reveal, RevealText } from '../animations'

export function WhyUs() {
  const { settings } = useSiteData()
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-espresso py-28 text-ivory sm:py-40">
      {settings.why_image_url && (
        <div className="absolute inset-0 -z-10 opacity-35">
          <MaskImage src={settings.why_image_url} alt="" from="center" className="h-full w-full bg-espresso" />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/40" />

      <div className="container-lux grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="label mb-6 flex items-center gap-4 text-champagne">
              <span className="font-serif text-base tracking-normal italic">06</span>
              <span className="h-px w-10 bg-current" />
              Why Choose Us
            </p>
          </Reveal>
          <span id="why-title">
            <RevealText text={'Passion in Every Frame.\nPrecision in Every Print.'} italicLast accent="text-champagne" className="text-[clamp(2.6rem,5.5vw,5.2rem)]" />
          </span>
        </div>

        <ol className="lg:col-span-5 lg:col-start-8 lg:pt-6">
          {settings.highlights.map((h, i) => (
            <li key={h} className="group border-b border-ivory/15 transition-colors duration-500 hover:border-champagne">
              <Reveal delay={i * 0.08} className="flex items-baseline gap-6 py-6">
                <span className="font-serif text-lg text-champagne italic">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif text-3xl transition-transform duration-700 ease-[var(--ease-lux)] group-hover:translate-x-2 sm:text-4xl">{h}</span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
