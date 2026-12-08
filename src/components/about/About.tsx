import { ArrowRight } from 'lucide-react'
import { useSiteData } from '../../hooks/useSiteData'
import { MaskImage, Reveal, RevealText } from '../animations'
import { onAnchorClick } from '../navigation/Navbar'

export function About() {
  const { settings } = useSiteData()
  return (
    <section id="about" className="relative overflow-hidden py-28 sm:py-40">
      <div className="container-lux grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-6">
          {settings.about_image_url ? (
            <MaskImage src={settings.about_image_url} alt={`Inside ${settings.studio_name}`} className="aspect-[4/5] w-full lg:w-[88%]" sizes="(min-width:1024px) 45vw, 100vw" />
          ) : (
            <div className="aspect-[4/5] w-full bg-sand lg:w-[88%]" />
          )}
          {/* champagne frame offset, editorial touch */}
          <div aria-hidden className="absolute -right-0 -bottom-8 hidden h-2/3 w-1/2 border border-champagne/60 lg:block" />
          <Reveal delay={0.4} className="absolute -bottom-10 left-6 bg-card px-7 py-6 shadow-[0_30px_60px_-30px_rgba(52,43,36,0.35)] sm:left-auto sm:right-[6%] lg:right-0">
            <p className="font-serif text-3xl italic">Since 2023</p>
            <p className="label mt-2 text-taupe">Mangrulpir · Maharashtra</p>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="label mb-6 flex items-center gap-4 text-bronze">
              <span className="font-serif text-base tracking-normal italic">01</span>
              <span className="h-px w-10 bg-current" />
              Our Creative Story
            </p>
          </Reveal>
          <RevealText text={'Every Detail\nTells a Story.'} italicLast className="text-[clamp(2.6rem,5.5vw,5rem)]" />
          <Reveal delay={0.2}>
            <p className="mt-8 text-[17px] leading-[1.8] text-taupe first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-antique">
              {settings.about_text}
            </p>
            {settings.proprietor && (
              <p className="mt-8 border-l-2 border-champagne pl-5">
                <span className="block font-serif text-2xl italic">{settings.proprietor}</span>
                <span className="label mt-1 block text-taupe">Proprietor</span>
              </p>
            )}
          </Reveal>
          <Reveal delay={0.3}>
            <a href="#portfolio" onClick={onAnchorClick} className="link-lux group mt-10 text-sm tracking-wide text-espresso">
              See Our Work
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
