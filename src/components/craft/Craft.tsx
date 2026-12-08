import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSiteData } from '../../hooks/useSiteData'
import { CMYK, irisPaths } from '../../lib/iris'
import { prefersReducedMotion } from '../../lib/utils'
import { Reveal } from '../animations'
import { SectionHeading } from '../ui/SectionHeading'

gsap.registerPlugin(ScrollTrigger)

/** Scroll-scrubbed timeline for a scene; reduced motion shows the finished state instead. */
function useScrub(ref: RefObject<HTMLElement | null>, build: (tl: gsap.core.Timeline) => () => void) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = prefersReducedMotion()
    const ctx = gsap.context(() => {
      const tl = gsap.timeline(reduce ? { paused: true } : { scrollTrigger: { trigger: el, start: 'top 85%', end: 'center 45%', scrub: 0.6 } })
      const update = build(tl)
      tl.eventCallback('onUpdate', update)
      if (reduce) tl.progress(1)
      update()
    }, el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

const STOPS = [1.8, 2, 2.8, 4, 5.6, 8, 11, 16]
const LENS = { x: 210, y: 198, glass: 44 }
// nearest standard f-stop for an opening radius (wide open = f/1.8)
const fStop = (r: number) => {
  const f = (1.8 * LENS.glass) / Math.max(r, 0.5)
  return STOPS.reduce((a, b) => (Math.abs(b - f) < Math.abs(a - f) ? b : a))
}

function CameraScene() {
  const { portfolio, settings } = useSiteData()
  const wrap = useRef<HTMLElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const blades = useRef<(SVGPathElement | null)[]>([])
  const photoSrc = portfolio[0]?.thumb_url ?? portfolio[0]?.image_url ?? settings.hero_image_url

  useScrub(wrap, (tl) => {
    const q = gsap.utils.selector(wrap)
    const iris = { r: 5, rot: 0 }
    const draw = () => irisPaths(iris.r, iris.rot, 7, 120).forEach((d, i) => blades.current[i]?.setAttribute('d', d))
    const origin = `${LENS.x} ${LENS.y}`
    gsap.set(q('.cam-photo'), { y: 104 })
    tl.to(q('.cam-ticks'), { rotation: 140, svgOrigin: origin, duration: 4, ease: 'none' }, 0)
      .to(q('.cam-focus'), { rotation: -100, svgOrigin: origin, duration: 4, ease: 'none' }, 0)
      .to(iris, { r: LENS.glass, rot: 0.8, duration: 4, ease: 'none', onUpdate: draw }, 0)
      // shutter: button press, blades snap shut and reopen, flash
      .to(q('.cam-button'), { y: 3, duration: 0.3 }, 4.4)
      .to(iris, { r: 0, rot: 1.25, duration: 0.35, ease: 'power2.in', onUpdate: draw }, 4.6)
      .to(q('.cam-flash'), { opacity: 0.85, duration: 0.12 }, 4.95)
      .to(iris, { r: LENS.glass, rot: 0.8, duration: 0.45, ease: 'power2.out', onUpdate: draw }, 5)
      .to(q('.cam-flash'), { opacity: 0, duration: 0.6 }, 5.07)
      .to(q('.cam-button'), { y: 0, duration: 0.3 }, 5.1)
      // the photograph slides out of the top
      .to(q('.cam-photo'), { y: 0, rotation: -6, svgOrigin: '200 60', duration: 3, ease: 'power2.out' }, 5.6)
      .to({}, { duration: 0.4 })
    draw()
    return () => {
      const t = tl.time()
      if (readout.current) readout.current.textContent = t < 4.5 ? `f/${fStop(iris.r)} · focusing` : t < 5.6 ? 'Shutter · click' : 'Captured'
    }
  })

  return (
    <Scene
      sceneRef={wrap}
      label="Photography"
      title="Captured with care"
      text="Focus, aperture, the click of the shutter — every frame of your wedding, event or portrait is shot and edited by our own team."
      readoutRef={readout}
    >
      <svg viewBox="0 0 400 320" className="h-auto w-full" role="img" aria-label="Illustration: a camera focusing, firing and ejecting a photograph">
        <defs>
          <radialGradient id="cam-glass" cx="0.4" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#5a4a3c" />
            <stop offset="0.55" stopColor="#1f1915" />
            <stop offset="1" stopColor="#0f0c0a" />
          </radialGradient>
          <radialGradient id="cam-flash-fill">
            <stop offset="0" stopColor="#f3eee5" />
            <stop offset="1" stopColor="#f3eee5" stopOpacity="0" />
          </radialGradient>
          <clipPath id="cam-iris">
            <circle cx={LENS.x} cy={LENS.y} r={LENS.glass} />
          </clipPath>
          <clipPath id="cam-photo-clip">
            <rect x="146" y="14" width="108" height="72" />
          </clipPath>
        </defs>

        {/* photograph (behind the body until it is ejected) */}
        <g className="cam-photo">
          <rect x="140" y="8" width="120" height="104" fill="#faf7f1" />
          {photoSrc && <image href={photoSrc} x="146" y="14" width="108" height="72" preserveAspectRatio="xMidYMid slice" clipPath="url(#cam-photo-clip)" />}
          <text x="200" y="102" textAnchor="middle" className="font-serif" fontSize="9" fontStyle="italic" fill="#6e6356">
            {settings.studio_name}
          </text>
        </g>

        {/* body */}
        <path d="M160 112 L174 84 H226 L240 112 Z" fill="#2a221c" stroke="#c5a77d" strokeOpacity="0.25" />
        <rect x="184" y="78" width="32" height="6" rx="1" fill="#3a3028" />
        <rect x="86" y="102" width="36" height="10" rx="3" fill="#3a3028" />
        <g className="cam-button">
          <rect x="282" y="101" width="24" height="11" rx="4" fill="#c5a77d" />
        </g>
        <rect x="60" y="110" width="280" height="172" rx="20" fill="#2a221c" stroke="#c5a77d" strokeOpacity="0.25" />
        <rect x="60" y="130" width="46" height="134" rx="14" fill="#231c17" />
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1="70" x2="96" y1={146 + i * 12} y2={146 + i * 12} stroke="#3a3028" strokeWidth="2" strokeLinecap="round" />
        ))}
        {settings.local_name && (
          <text x="312" y="140" textAnchor="middle" className="font-deva" fontSize="14" fill="#c5a77d" fillOpacity="0.85">
            {settings.local_name}
          </text>
        )}

        {/* lens */}
        <circle cx={LENS.x} cy={LENS.y} r="78" fill="#1a1512" stroke="#c5a77d" strokeOpacity="0.4" />
        <g className="cam-ticks">
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i / 36) * Math.PI * 2
            const r1 = i % 3 === 0 ? 66 : 70
            return (
              <line
                key={i}
                x1={LENS.x + Math.cos(a) * r1}
                y1={LENS.y + Math.sin(a) * r1}
                x2={LENS.x + Math.cos(a) * 74}
                y2={LENS.y + Math.sin(a) * 74}
                stroke="#c5a77d"
                strokeOpacity={i % 3 === 0 ? 0.8 : 0.4}
              />
            )
          })}
        </g>
        <g className="cam-focus">
          <circle cx={LENS.x} cy={LENS.y} r="62" fill="#221c17" />
          {Array.from({ length: 48 }, (_, i) => {
            const a = (i / 48) * Math.PI * 2
            return <line key={i} x1={LENS.x + Math.cos(a) * 52} y1={LENS.y + Math.sin(a) * 52} x2={LENS.x + Math.cos(a) * 61} y2={LENS.y + Math.sin(a) * 61} stroke="#3d3229" strokeWidth="2" />
          })}
        </g>
        <circle cx={LENS.x} cy={LENS.y} r="50" fill="#0f0c0a" />
        <circle cx={LENS.x} cy={LENS.y} r={LENS.glass} fill="url(#cam-glass)" />
        <g clipPath="url(#cam-iris)" transform={`translate(${LENS.x} ${LENS.y})`}>
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} ref={(el) => void (blades.current[i] = el)} fill="#2b231d" stroke="#c5a77d" strokeOpacity="0.35" strokeWidth="0.6" />
          ))}
        </g>
        <ellipse cx={LENS.x - 16} cy={LENS.y - 18} rx="14" ry="7" transform={`rotate(-35 ${LENS.x - 16} ${LENS.y - 18})`} fill="#f3eee5" fillOpacity="0.16" />
        <circle cx={LENS.x + 18} cy={LENS.y + 16} r="3" fill="#f3eee5" fillOpacity="0.12" />

        <circle className="cam-flash" cx={LENS.x} cy={LENS.y} r="200" fill="url(#cam-flash-fill)" opacity="0" />
      </svg>
    </Scene>
  )
}

function PrinterScene() {
  const { settings } = useSiteData()
  const wrap = useRef<HTMLElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const PRINT = 8.1 // seconds of timeline spent printing

  useScrub(wrap, (tl) => {
    const q = gsap.utils.selector(wrap)
    tl.to(q('.pr-carriage'), { x: 232, duration: 0.45, repeat: 17, yoyo: true, ease: 'sine.inOut' }, 0)
      .fromTo(q('.pr-banner'), { y: -176 }, { y: 0, duration: PRINT, ease: 'none' }, 0)
      .to(q('.pr-tank'), { scaleY: (i: number) => 0.55 + i * 0.08, transformOrigin: '50% 100%', duration: PRINT, ease: 'none' }, 0)
      .to(q('.pr-wet'), { opacity: 0, duration: 0.4 }, PRINT)
      .to(q('.pr-carriage'), { x: 0, duration: 0.5 }, PRINT + 0.1)
      .to({}, { duration: 0.4 })
    return () => {
      const pct = Math.min(100, Math.round((tl.time() / PRINT) * 100))
      if (readout.current) readout.current.textContent = pct < 100 ? `Printing · ${pct}%` : 'Printed · ready to install'
    }
  })

  return (
    <Scene
      sceneRef={wrap}
      label="Flex Printing"
      title="Printed in our studio"
      text="Flex banners, hoardings and one-way vision roll off our own large-format printer — designed, printed and finished under one roof."
      readoutRef={readout}
    >
      <svg viewBox="0 0 400 320" className="h-auto w-full" role="img" aria-label="Illustration: a large-format printer printing an Aarambh banner">
        <defs>
          <linearGradient id="pr-cmyk" x1="0" x2="1">
            {CMYK.map((c, i) => (
              <stop key={c} offset={i / 3} stopColor={c} />
            ))}
          </linearGradient>
          <clipPath id="pr-media">
            <rect x="64" y="100" width="272" height="176" />
          </clipPath>
        </defs>

        <ellipse cx="200" cy="300" rx="170" ry="7" fill="#000" fillOpacity="0.25" />
        {/* stand */}
        <path d="M66 96 H84 L90 296 H58 Z" fill="#231c17" />
        <path d="M316 96 H334 L342 296 H310 Z" fill="#231c17" />
        <rect x="84" y="262" width="232" height="6" fill="#231c17" />

        {/* banner coming out of the machine */}
        <g clipPath="url(#pr-media)">
          <g className="pr-banner">
            <rect x="64" y="100" width="272" height="176" fill="#f3eee5" />
            <rect x="64" y="100" width="272" height="24" fill="#342b24" />
            <text x="200" y="116" textAnchor="middle" fontSize="7.5" letterSpacing="2.2" fill="#c5a77d" className="font-sans" fontWeight="600">
              FLEX · BANNER · ONE-WAY VISION
            </text>
            <path d="M120 200 Q200 136 280 200" fill="none" stroke="#c5a77d" strokeWidth="1.2" />
            <text x="200" y="196" textAnchor="middle" className="font-deva" fontSize="50" fill="#342b24">
              {settings.local_name ?? settings.studio_name}
            </text>
            <text x="200" y="216" textAnchor="middle" fontSize="7" letterSpacing="2.6" fill="#6e6356" className="font-sans" fontWeight="600">
              {settings.tagline?.toUpperCase()}
            </text>
            {/* colour bar + crop marks, like a real proof */}
            {CMYK.map((c, i) => (
              <rect key={c} x={150 + i * 26} y="240" width="22" height="12" fill={c} />
            ))}
            <path d="M72 108 v10 M72 108 h10 M328 108 v10 M328 108 h-10 M72 268 v-10 M72 268 h10 M328 268 v-10 M328 268 h-10" stroke="#342b24" strokeOpacity="0.5" />
          </g>
        </g>
        <rect className="pr-wet" x="64" y="100" width="272" height="2.5" fill="url(#pr-cmyk)" />

        {/* machine body */}
        <rect x="24" y="40" width="352" height="58" rx="10" fill="#2a221c" stroke="#c5a77d" strokeOpacity="0.25" />
        <rect x="40" y="45" width="300" height="15" rx="4" fill="#3a3028" />
        <text x="190" y="56" textAnchor="middle" fontSize="8" letterSpacing="1.5" fill="#c5a77d" className="font-sans" fontWeight="600">
          {(settings.studio_name + ' · FLEX PRINTING').toUpperCase()}
        </text>
        <rect x="60" y="64" width="282" height="26" rx="3" fill="#15110e" />
        <line x1="62" x2="340" y1="82" y2="82" stroke="#c5a77d" strokeOpacity="0.35" />
        <g className="pr-carriage">
          <rect x="64" y="67" width="42" height="18" rx="3" fill="#c5a77d" />
          {CMYK.map((c, i) => (
            <rect key={c} x={69 + i * 9} y="83" width="6" height="4" fill={c} />
          ))}
        </g>
        {/* control panel + ink tanks */}
        <rect x="348" y="47" width="22" height="13" rx="2" fill="#4f8a99" fillOpacity="0.55" />
        {CMYK.map((c, i) => (
          <rect key={c} className="pr-tank" x={348 + i * 6} y="66" width="4" height="24" rx="1" fill={c} />
        ))}
        <rect x="56" y="96" width="288" height="4" rx="1" fill="#0f0c0a" />
      </svg>
    </Scene>
  )
}

function Scene({
  sceneRef,
  label,
  title,
  text,
  readoutRef,
  children,
}: {
  sceneRef: RefObject<HTMLElement | null>
  label: string
  title: string
  text: string
  readoutRef: RefObject<HTMLSpanElement | null>
  children: ReactNode
}) {
  return (
    <Reveal>
      <figure ref={sceneRef} className="flex h-full flex-col border border-ivory/10 bg-[#2e2620]">
        <div className="px-6 pt-8 sm:px-10 sm:pt-10">{children}</div>
        <figcaption className="mt-auto border-t border-ivory/10 px-6 py-7 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="label text-champagne">{label}</p>
            <span ref={readoutRef} aria-hidden className="font-mono text-[11px] tracking-wider text-ivory/60 uppercase" />
          </div>
          <h3 className="mt-3 text-[2rem] text-ivory">{title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ivory/70">{text}</p>
        </figcaption>
      </figure>
    </Reveal>
  )
}

export function Craft() {
  return (
    <section id="craft" className="bg-espresso py-28 text-ivory sm:py-40">
      <div className="container-lux">
        <SectionHeading
          dark
          index="03"
          label="Our Craft"
          title={'Behind the Lens.\nBehind the Press.'}
          intro="One studio, two crafts. Scroll to watch a photograph being taken and a banner coming off our printer."
        />
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          <CameraScene />
          <PrinterScene />
        </div>
      </div>
    </section>
  )
}
