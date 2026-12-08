import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSiteData } from '../../hooks/useSiteData'
import type { Package, PackageCategory } from '../../lib/types'
import { cn, formatPrice } from '../../lib/utils'
import { packageMessage, waHref } from '../../lib/whatsapp'
import { ease, Reveal } from '../animations'
import { onAnchorClick } from '../navigation/Navbar'
import { SectionHeading } from '../ui/SectionHeading'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'

const TABS: { id: PackageCategory; label: string }[] = [
  { id: 'photography', label: 'Photography' },
  { id: 'printing', label: 'Printing' },
]
const COLS: Record<number, string> = { 1: 'lg:grid-cols-1 max-w-md', 2: 'md:grid-cols-2 max-w-4xl', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'md:grid-cols-2 xl:grid-cols-4' }

export function Packages() {
  const { packages, settings } = useSiteData()
  const tabs = TABS.filter((t) => packages.some((p) => p.category === t.id))
  const [tab, setTab] = useState<PackageCategory>('photography')
  if (!tabs.length) return null
  const current = tabs.some((t) => t.id === tab) ? tab : tabs[0].id
  const list = packages.filter((p) => p.category === current)

  return (
    <section id="packages" className="relative bg-sand py-28 sm:py-40">
      <div className="container-lux">
        <SectionHeading
          index="05"
          label="Packages"
          title={'Choose the Experience\nThat Fits Your Vision.'}
          intro="Thoughtfully composed packages for every celebration and every brief. Need something different? Every package can be tailored."
        />

        {tabs.length > 1 && (
          <div role="tablist" aria-label="Package type" className="mt-16 inline-flex border border-line bg-ivory p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={current === t.id}
                onClick={() => setTab(t.id)}
                className={cn('relative px-6 py-3 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors duration-500 sm:px-10', current === t.id ? 'text-ivory' : 'text-taupe hover:text-espresso')}
              >
                {current === t.id && <motion.span layoutId="pkg-tab" className="absolute inset-0 bg-espresso" transition={{ duration: 0.6, ease }} />}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.ul
            key={current}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease }}
            className={cn('mt-10 grid gap-6', COLS[Math.min(list.length, 4)] ?? COLS[3])}
          >
            {list.map((p, i) => (
              <PackageCard key={p.id} pkg={p} index={i} whatsapp={settings.whatsapp} />
            ))}
          </motion.ul>
        </AnimatePresence>

        {settings.packages_note && current === 'photography' && (
          <Reveal>
            <p className="mx-auto mt-14 flex max-w-4xl items-center justify-center gap-4 border border-champagne bg-ivory px-6 py-5 text-center font-serif text-xl font-semibold text-espresso shadow-[0_20px_40px_-30px_rgba(52,43,36,0.5)] sm:px-10 sm:text-2xl">
              <span aria-hidden className="hidden h-2 w-2 shrink-0 rotate-45 bg-champagne sm:block" />
              {settings.packages_note}
              <span aria-hidden className="hidden h-2 w-2 shrink-0 rotate-45 bg-champagne sm:block" />
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}

function PackageCard({ pkg, index, whatsapp }: { pkg: Package; index: number; whatsapp: string | null }) {
  const href = waHref(whatsapp, packageMessage(pkg.name, pkg.category))
  const dark = pkg.is_featured
  return (
    <li
      className={cn(
        'group relative flex flex-col border p-8 transition-[transform,border-color,box-shadow] duration-700 ease-[var(--ease-lux)] hover:-translate-y-2 sm:p-10',
        dark
          ? 'border-espresso bg-espresso text-ivory shadow-[0_40px_80px_-40px_rgba(52,43,36,0.6)]'
          : 'border-line bg-card hover:border-champagne hover:shadow-[0_30px_60px_-40px_rgba(52,43,36,0.35)]',
      )}
    >
      {dark && <span className="label absolute -top-3 left-8 bg-champagne px-3 py-1.5 text-espresso sm:left-10">Recommended</span>}
      {pkg.image_url && <img src={pkg.image_url} alt="" loading="lazy" className="-mx-8 -mt-8 mb-8 aspect-[16/10] w-[calc(100%+4rem)] max-w-none object-cover sm:-mx-10 sm:-mt-10 sm:w-[calc(100%+5rem)]" />}
      <p className={cn('label', dark ? 'text-champagne' : 'text-bronze')}>
        {pkg.category === 'photography' ? 'Photography' : 'Printing'} · {String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="mt-4 text-[2.4rem]">{pkg.name}</h3>
      <div className="mt-6 flex items-baseline gap-3">
        <span className="font-serif text-5xl font-medium">{formatPrice(pkg.price)}</span>
      </div>
      {pkg.price_note && <p className={cn('mt-1 text-sm', dark ? 'text-ivory/60' : 'text-taupe')}>{pkg.price_note}</p>}
      {pkg.extra_day_price != null && (
        <div className={cn('mt-5 flex items-center justify-between gap-4 border px-4 py-3', dark ? 'border-champagne/40 bg-ivory/5' : 'border-champagne/60 bg-sand/60')}>
          <span className={cn('label', dark ? 'text-champagne' : 'text-bronze')}>3rd Day Add-on</span>
          <span className="font-serif text-xl font-medium whitespace-nowrap">+ {formatPrice(pkg.extra_day_price)}</span>
        </div>
      )}
      {pkg.description && <p className={cn('mt-5 text-sm leading-relaxed', dark ? 'text-ivory/75' : 'text-taupe')}>{pkg.description}</p>}

      <div className={cn('my-7 h-px origin-left transition-transform duration-700 group-hover:scale-x-100', dark ? 'bg-champagne/50' : 'scale-x-50 bg-champagne')} />

      <ul className="flex-1 space-y-3 text-[14px]">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-3">
            <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rotate-45 bg-champagne" />
            {f}
          </li>
        ))}
      </ul>

      {pkg.notes && <p className={cn('mt-6 text-xs italic', dark ? 'text-ivory/60' : 'text-taupe')}>Note: {pkg.notes}</p>}

      <a
        href={href}
        onClick={onAnchorClick}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        className={cn('btn mt-8 w-full', dark ? 'btn-light' : 'btn-dark')}
        aria-label={`Enquire about the ${pkg.name} on WhatsApp`}
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Enquire Now</span>
      </a>
    </li>
  )
}
