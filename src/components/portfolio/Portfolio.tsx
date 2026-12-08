import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import { useSiteData } from '../../hooks/useSiteData'
import { cn } from '../../lib/utils'
import { ease } from '../animations'
import { SectionHeading } from '../ui/SectionHeading'
import { FrameCorners } from '../camera/Viewfinder'
import { Lightbox } from './Lightbox'

export function Portfolio() {
  const { portfolio, categories } = useSiteData()
  const [active, setActive] = useState('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const usedCategories = useMemo(() => categories.filter((c) => portfolio.some((p) => p.category_id === c.id)), [categories, portfolio])
  const items = useMemo(() => (active === 'all' ? portfolio : portfolio.filter((p) => p.category_id === active)), [active, portfolio])
  const catName = (id: string | null) => categories.find((c) => c.id === id)?.name

  return (
    <section id="portfolio" className="py-28 sm:py-40">
      <div className="container-lux">
        <SectionHeading
          index="04"
          label="Our Work"
          title={'A Collection of\nOur Finest Work.'}
          intro="A curated selection of weddings, portraits, celebrations and design work — moments and objects we were trusted to shape."
        />

        {usedCategories.length > 1 && (
          <div role="tablist" aria-label="Filter portfolio" className="-mx-5 mt-16 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {[{ id: 'all', name: 'All Work' }, ...usedCategories].map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  'shrink-0 border px-5 py-2.5 text-[12px] font-semibold tracking-[0.14em] uppercase transition-colors duration-500',
                  active === c.id ? 'border-espresso bg-espresso text-ivory' : 'border-line text-taupe hover:border-champagne hover:text-espresso',
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}

        {items.length === 0 ? (
          <p className="mt-16 border border-dashed border-line p-16 text-center font-serif text-2xl text-taupe italic">
            New work is being curated — please check back soon.
          </p>
        ) : (
          <ul key={active} className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
              {items.map((p, i) => (
                <motion.li
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                  transition={{ duration: 0.9, ease, delay: (i % 3) * 0.08 }}
                  className="break-inside-avoid"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(i)}
                    className="group relative block w-full overflow-hidden bg-sand text-left"
                    aria-label={`Open ${p.title ?? 'image'} in full screen`}
                  >
                    <img
                      src={p.thumb_url ?? p.image_url}
                      alt={p.title ?? catName(p.category_id) ?? 'Portfolio image'}
                      width={p.width ?? undefined}
                      height={p.height ?? undefined}
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        'w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-[1.07]',
                        !p.width && (i % 3 === 0 ? 'aspect-[3/4]' : i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[1/1]'),
                      )}
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-espresso/75 via-espresso/0 to-transparent p-6 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="label text-champagne">{catName(p.category_id)}</span>
                      {p.title && <span className="mt-1 font-serif text-2xl text-ivory">{p.title}</span>}
                      <Maximize2 className="absolute top-8 right-8 h-4 w-4 text-ivory" />
                    </div>
                    {/* viewfinder corners close in on hover, like framing a shot */}
                    <FrameCorners
                      className="inset-3 scale-110 text-ivory/80 opacity-0 transition-[opacity,transform] duration-700 ease-[var(--ease-lux)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                      size="h-5 w-5"
                    />
                  </button>
                </motion.li>
              ))}
          </ul>
        )}
      </div>

      <Lightbox items={items} index={openIndex} onChange={setOpenIndex} categoryName={catName} />
    </section>
  )
}
