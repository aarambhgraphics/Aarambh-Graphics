import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useSiteData } from '../../hooks/useSiteData'
import { irisPaths } from '../../lib/iris'
import { prefersReducedMotion } from '../../lib/utils'

const KEY = 'aarambh-intro-seen'
const BLADES = 7

// Decided once at load so the hero can delay its own entrance until the iris has opened.
export const introWillPlay =
  typeof window !== 'undefined' && !prefersReducedMotion() && !sessionStorage.getItem(KEY)
/** Seconds to add to hero/nav entrance delays while the intro plays. */
export const INTRO_OFFSET = introWillPlay ? 1.5 : 0

/** Camera-aperture curtain: the page is revealed through iris blades opening, once per visit. */
export function ApertureIntro() {
  const { settings } = useSiteData()
  const [done, setDone] = useState(!introWillPlay)
  const rootRef = useRef<HTMLDivElement>(null)
  const bladeRefs = useRef<(SVGPathElement | null)[]>([])
  const svgRef = useRef<SVGSVGElement>(null)
  const markRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (done) return
    sessionStorage.setItem(KEY, '1')
    const iris = { r: 0, rot: 0 }
    const draw = () => irisPaths(iris.r, iris.rot, BLADES).forEach((d, i) => bladeRefs.current[i]?.setAttribute('d', d))
    draw()
    const tl = gsap.timeline({ onComplete: () => setDone(true) })
    tl.to(markRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })
      .to(markRef.current, { opacity: 0, scale: 0.92, duration: 0.3, ease: 'power2.in' }, '+=0.35')
      .to(flashRef.current, { opacity: 0.35, duration: 0.06 }, '<0.15')
      .to(flashRef.current, { opacity: 0, duration: 0.4 })
      .to(iris, { r: 135, rot: 0.9, duration: 1.05, ease: 'power3.inOut', onUpdate: draw }, '<-0.3')
      .to(svgRef.current, { scale: 1.35, opacity: 0, duration: 0.55, ease: 'power2.in', transformOrigin: '50% 50%' }, '-=0.45')
    return () => {
      tl.kill()
    }
  }, [done])

  if (done) return null
  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none fixed inset-0 z-[300]">
      <svg ref={svgRef} viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <clipPath id="intro-lens">
            <circle r="100" />
          </clipPath>
          <radialGradient id="intro-blade" r="0.9">
            <stop offset="0" stopColor="#4a3d33" />
            <stop offset="1" stopColor="#2a221c" />
          </radialGradient>
        </defs>
        {/* everything outside the lens */}
        <path fill="#2a221c" fillRule="evenodd" d="M-1000-1000H1000V1000H-1000ZM100 0A100 100 0 1 0-100 0A100 100 0 1 0 100 0Z" />
        <g clipPath="url(#intro-lens)">
          {Array.from({ length: BLADES }, (_, i) => (
            <path key={i} ref={(el) => void (bladeRefs.current[i] = el)} fill="url(#intro-blade)" stroke="#c5a77d" strokeOpacity="0.35" strokeWidth="0.35" />
          ))}
        </g>
        <circle r="99.6" fill="none" stroke="#c5a77d" strokeOpacity="0.5" strokeWidth="0.4" />
      </svg>
      <div ref={markRef} className="absolute inset-0 flex translate-y-3 flex-col items-center justify-center text-center opacity-0">
        {settings.local_name && (
          <span lang="mr" className="font-deva text-[clamp(4rem,12vw,8rem)] leading-none text-champagne">
            {settings.local_name}
          </span>
        )}
        <span className="label mt-5 text-ivory/70">{settings.tagline}</span>
      </div>
      <div ref={flashRef} className="absolute inset-0 bg-ivory opacity-0" />
    </div>
  )
}
