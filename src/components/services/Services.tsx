import { ArrowUpRight } from 'lucide-react'
import { useSiteData } from '../../hooks/useSiteData'
import { serviceMessage, waHref } from '../../lib/whatsapp'
import { Reveal } from '../animations'
import { onAnchorClick } from '../navigation/Navbar'
import { SectionHeading } from '../ui/SectionHeading'

export function Services() {
  const { services, settings } = useSiteData()
  if (!services.length) return null

  return (
    <section id="services" className="bg-sand py-28 sm:py-40">
      <div className="container-lux">
        <SectionHeading
          index="02"
          label="What We Do"
          title={'Creative Solutions,\nBeautifully Crafted.'}
          intro="From the first sketch to the final print, from the first look to the last dance — every service is handled in-house with the same devotion to craft."
        />

        <ul className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-28 lg:grid-cols-3 lg:gap-y-24 lg:[&>li:nth-child(3n+2)]:translate-y-20">
          {services.map((s, i) => {
            const href = waHref(settings.whatsapp, serviceMessage(s.title))
            return (
              <li key={s.id}>
                <Reveal delay={(i % 3) * 0.1}>
                  <article className="group">
                    <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
                      {s.image_url ? (
                        <img
                          src={s.image_url}
                          alt={s.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center font-serif text-[9rem] text-champagne/40 italic">{s.title[0]}</div>
                      )}
                      <span className="absolute top-5 left-5 font-serif text-lg text-ivory italic mix-blend-difference">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="absolute inset-0 bg-espresso/0 transition-colors duration-700 group-hover:bg-espresso/15" />
                    </div>
                    <div className="mt-6 flex items-start justify-between gap-6 border-t border-line pt-5">
                      <div>
                        <h3 className="text-[1.9rem]">{s.title}</h3>
                        {s.description && <p className="mt-2 max-w-sm text-sm leading-relaxed text-taupe">{s.description}</p>}
                      </div>
                    </div>
                    <a
                      href={href}
                      onClick={onAnchorClick}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="link-lux mt-4 text-[12px] tracking-[0.18em] text-bronze uppercase"
                      aria-label={`Enquire about ${s.title}`}
                    >
                      Enquire <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
