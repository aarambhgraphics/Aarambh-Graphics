import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn, prefersReducedMotion } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

export const ease = [0.22, 1, 0.36, 1] as const
const viewport = { once: true, margin: '0px 0px -12% 0px' }

/** Fade-and-rise when scrolled into view. */
export function Reveal({ children, delay = 0, className, y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  // reduced motion: render the final state instead of animating in
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

const line: Variants = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: '0%', transition: { duration: 1.1, ease, delay: i * 0.12 } }),
}

/** Headline whose lines slide up from behind a mask, one after another. Use "\n" to break lines. */
export function RevealText({
  text,
  as: Tag = 'h2',
  className,
  italicLast = false,
  accent = 'text-antique',
  delay = 0,
  animateOnMount = false,
}: {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  italicLast?: boolean
  /** colour of the italic last line: antique on light backgrounds, champagne on dark */
  accent?: string
  delay?: number
  animateOnMount?: boolean
}) {
  const reduce = useReducedMotion()
  const lines = text.split('\n')
  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport }
  return (
    <Tag className={className} aria-label={text.replace(/\n/g, ' ')}>
      <motion.span initial={reduce ? false : 'hidden'} {...trigger} className="block" aria-hidden>
        {lines.map((l, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              custom={i + delay / 0.12}
              variants={line}
              className={cn('block', italicLast && i === lines.length - 1 && `italic ${accent}`)}
            >
              {l}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Image revealed by an expanding clip-path, with optional gentle GSAP parallax. */
export function MaskImage({
  src,
  alt,
  className,
  imgClassName,
  parallax = true,
  from = 'bottom',
  sizes,
  eager = false,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  parallax?: boolean
  from?: 'bottom' | 'left' | 'center'
  sizes?: string
  eager?: boolean
}) {
  const imgRef = useRef<HTMLImageElement>(null)
  const reduce = useReducedMotion()
  const hidden = { bottom: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', center: 'inset(18% 18% 18% 18%)' }[from]

  useEffect(() => {
    if (!parallax || prefersReducedMotion() || !imgRef.current) return
    const tween = gsap.fromTo(
      imgRef.current,
      { yPercent: -6 },
      { yPercent: 6, ease: 'none', scrollTrigger: { trigger: imgRef.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [parallax])

  return (
    <motion.div
      className={cn('relative overflow-hidden bg-sand', className)}
      initial={reduce ? false : { clipPath: hidden }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={viewport}
      transition={{ duration: 1.4, ease }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('h-full w-full object-cover', parallax && 'scale-[1.14]', imgClassName)}
      />
    </motion.div>
  )
}

/** Thin champagne rule that draws itself across the page. */
export function Divider({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      aria-hidden
      className={cn('h-px origin-left bg-champagne/70', className)}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 1.6, ease }}
    />
  )
}
