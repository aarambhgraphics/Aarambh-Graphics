import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useSiteData } from '../../hooks/useSiteData'
import { prefersReducedMotion } from '../../lib/utils'
import { ease, RevealText } from '../animations'
import { onAnchorClick } from '../navigation/Navbar'
import { INTRO_OFFSET } from '../camera/ApertureIntro'
import { HeroViewfinder } from '../camera/Viewfinder'

const D = INTRO_OFFSET // entrance waits for the aperture intro

export function Hero() {
  const { settings } = useSiteData()
  const bgRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // Background drifts and darkens slightly as the hero scrolls away.
  useEffect(() => {
    if (prefersReducedMotion() || !bgRef.current) return
    const t = gsap.to(bgRef.current, {
      yPercent: 14,
      scale: 1.06,
      ease: 'none',
      scrollTrigger: { trigger: bgRef.current.parentElement, start: 'top top', end: 'bottom top', scrub: true },
    })
    return () => {
      t.scrollTrigger?.kill()
      t.kill()
    }
  }, [])

  const img = settings.hero_image_url

  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-ivory">
      {/* Image mask reveal + slow settle zoom */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { clipPath: 'inset(12% 8% 12% 8%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.8, ease, delay: D }}
      >
        <div ref={bgRef} className="absolute inset-0">
          {img ? (
            <motion.img
              src={img}
              alt=""
              fetchPriority="high"
              // focus pull: starts soft, sharpens as the AF square locks
              initial={reduce ? false : { scale: 1.25, filter: 'blur(14px)' }}
              animate={{ scale: 1.05, filter: 'blur(0px)' }}
              transition={{ scale: { duration: 3.2, ease, delay: D }, filter: { duration: 1.4, ease: 'easeOut', delay: D + 0.3 } }}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_70%_30%,#5a4a3c_0%,#342b24_60%)]" />
          )}
        </div>
        {/* warm overlay for legibility */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(52,43,36,0.45)_0%,rgba(52,43,36,0.15)_35%,rgba(52,43,36,0.75)_100%)]" />
        <div className="absolute inset-0 bg-[#c5a77d]/10 mix-blend-multiply" />
      </motion.div>

      <HeroViewfinder delay={D + 0.2} />

      <div className="container-lux relative flex flex-1 flex-col justify-end pt-32 pb-14 sm:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: D + 0.9 }}
          className="label mb-8 flex items-center gap-4 text-champagne"
        >
          <span className="h-px w-12 bg-champagne" />
          {settings.motto && (
            <span lang="mr" className="font-deva text-base font-normal tracking-normal normal-case">
              {settings.motto}
            </span>
          )}
          <span className="hidden sm:inline">{settings.tagline}</span>
        </motion.p>

        <RevealText
          as="h1"
          animateOnMount
          delay={D + 0.9}
          italicLast
          accent="text-champagne"
          text={settings.hero_headline}
          className="max-w-[14ch] text-[clamp(3rem,min(10vw,15svh),9.5rem)] leading-[0.92] font-normal"
        />

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: D + 1.5 }}
            className="max-w-md text-base leading-relaxed text-ivory/80 md:col-span-5 md:text-lg"
          >
            {settings.hero_description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: D + 1.7 }}
            className="flex flex-wrap gap-3 md:col-span-7 md:justify-end lg:pr-14"
          >
            <a href="#portfolio" onClick={onAnchorClick} className="btn btn-light">
              <span>Explore Our Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#services" onClick={onAnchorClick} className="btn btn-outline text-ivory">
              <span>Discover Our Services</span>
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        onClick={onAnchorClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D + 2.2, duration: 1 }}
        className="absolute right-5 bottom-14 hidden flex-col items-center gap-3 text-ivory/70 sm:right-8 lg:flex"
        aria-label="Scroll to about section"
      >
        <span className="label [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-ivory/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-champagne"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.a>

    </section>
  )
}
