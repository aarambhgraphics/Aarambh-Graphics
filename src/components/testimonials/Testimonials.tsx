import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useSiteData } from '../../hooks/useSiteData'
import { cn } from '../../lib/utils'
import { Divider, ease, Reveal } from '../animations'

export function Testimonials() {
  const { testimonials } = useSiteData()
  const [[i, dir], setState] = useState([0, 1])
  if (!testimonials.length) return null
  const t = testimonials[i % testimonials.length]
  const go = (d: number) => setState(([n]) => [(n + d + testimonials.length) % testimonials.length, d])

  return (
    <section aria-labelledby="testimonials-title" className="py-28 sm:py-40">
      <div className="container-lux">
        <Reveal>
          <p className="label flex items-center gap-4 text-bronze">
            <span className="h-px w-10 bg-current" />
            <span id="testimonials-title">Kind Words</span>
          </p>
        </Reveal>

        <div className="relative mt-12 grid gap-12 lg:grid-cols-12">
          <span aria-hidden className="pointer-events-none font-serif text-[14rem] leading-none text-champagne/40 select-none lg:col-span-2 lg:-mt-10">
            “
          </span>
          <div className="lg:col-span-9 lg:col-start-3" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={t.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.7, ease }}
                drag={testimonials.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => Math.abs(info.offset.x) > 60 && go(info.offset.x < 0 ? 1 : -1)}
                className="touch-pan-y pt-16 lg:pt-4"
              >
                <blockquote className="font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.2] font-normal italic">{t.review}</blockquote>
                <figcaption className="mt-10 flex items-center gap-5">
                  {t.photo_url ? (
                    <img src={t.photo_url} alt={t.customer_name} loading="lazy" className="h-14 w-14 rounded-full object-cover" />
                  ) : (
                    <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-full bg-sand font-serif text-2xl text-antique">
                      {t.customer_name[0]}
                    </span>
                  )}
                  <span>
                    <span className="block font-semibold">{t.customer_name}</span>
                    {t.service_category && <span className="label mt-1 block text-taupe">{t.service_category}</span>}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {testimonials.length > 1 && (
              <div className="mt-14 flex items-center gap-6">
                <button onClick={() => go(-1)} aria-label="Previous testimonial" className="border border-line p-3.5 transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button onClick={() => go(1)} aria-label="Next testimonial" className="border border-line p-3.5 transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory">
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="ml-2 flex">
                  {testimonials.map((x, n) => (
                    <button
                      key={x.id}
                      onClick={() => setState([n, n > i ? 1 : -1])}
                      aria-label={`Show testimonial ${n + 1}`}
                      aria-current={n === i}
                      className="group/dot flex h-11 items-center px-1"
                    >
                      <span className={cn('block h-px transition-all duration-500', n === i ? 'w-10 bg-espresso' : 'w-5 bg-taupe/40 group-hover/dot:bg-antique')} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <Divider className="mt-28" />
      </div>
    </section>
  )
}
