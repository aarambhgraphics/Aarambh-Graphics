import { Reveal, RevealText } from '../animations'
import { cn } from '../../lib/utils'

export function SectionHeading({
  index,
  label,
  title,
  intro,
  dark = false,
  className,
}: {
  index?: string
  label: string
  title: string
  intro?: string
  dark?: boolean
  className?: string
}) {
  return (
    <div className={cn('grid gap-8 lg:grid-cols-12 lg:items-end', className)}>
      <div className="lg:col-span-8">
        <Reveal>
          <p className={cn('label mb-6 flex items-center gap-4', dark ? 'text-champagne' : 'text-bronze')}>
            {index && <span className="font-serif text-base tracking-normal italic">{index}</span>}
            <span className="h-px w-10 bg-current" />
            {label}
          </p>
        </Reveal>
        <RevealText text={title} italicLast accent={dark ? 'text-champagne' : 'text-antique'} className={cn('text-[clamp(2.6rem,6vw,5.5rem)]', dark ? 'text-ivory' : 'text-espresso')} />
      </div>
      {intro && (
        <Reveal delay={0.2} className="lg:col-span-4">
          <p className={cn('max-w-md text-[15px] leading-relaxed', dark ? 'text-ivory/70' : 'text-taupe')}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
