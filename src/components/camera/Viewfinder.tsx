import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/utils'
import { ease } from '../animations'

/** Four L-shaped viewfinder corners filling their (positioned) parent. */
export function FrameCorners({ className, size = 'h-7 w-7' }: { className?: string; size?: string }) {
  const corner = cn('absolute border-current', size)
  return (
    <span aria-hidden className={cn('pointer-events-none absolute', className)}>
      <span className={cn(corner, 'top-0 left-0 border-t-[1.5px] border-l-[1.5px]')} />
      <span className={cn(corner, 'top-0 right-0 border-t-[1.5px] border-r-[1.5px]')} />
      <span className={cn(corner, 'bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]')} />
      <span className={cn(corner, 'right-0 bottom-0 border-r-[1.5px] border-b-[1.5px]')} />
    </span>
  )
}

/** Hero overlay: frame lines settle in, the AF square hunts and locks while the photo sharpens. */
export function HeroViewfinder({ delay }: { delay: number }) {
  const reduce = useReducedMotion()
  const show = reduce ? false : undefined
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 text-ivory/55">
      <motion.div
        initial={show ?? { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease, delay }}
        className="absolute inset-x-4 top-[88px] bottom-5 sm:inset-x-8 sm:bottom-8"
      >
        <FrameCorners className="inset-0" size="h-8 w-8 sm:h-10 sm:w-10" />
        {/* centre cross */}
        <span className="absolute top-1/2 left-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-current" />
        <span className="absolute top-1/2 left-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-current" />
      </motion.div>

      {/* exposure readout */}
      <motion.p
        initial={show ?? { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: delay + 0.6 }}
        className="label absolute top-[104px] right-8 hidden items-center gap-4 text-[10px] text-ivory/75 md:flex"
      >
        <span className="flex items-center gap-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-champagne"
            animate={reduce ? undefined : { opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: 3, delay: delay + 0.6 }}
          />
          AF-S
        </span>
        <span>f/1.8</span>
        <span>1/250</span>
        <span>ISO 100</span>
      </motion.p>

      {/* autofocus square: hunts large, then locks small in champagne */}
      <motion.div
        className="absolute top-[40%] left-[62%] hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 md:block"
        initial={show ?? { opacity: 0, scale: 1.9 }}
        animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 1, 1], scale: [1.9, 1.15, 1.3, 1], color: ['#f3eee5', '#f3eee5', '#f3eee5', '#c5a77d'] }}
        transition={{ duration: 1.5, times: [0, 0.4, 0.65, 1], ease: 'easeInOut', delay: delay + 0.2 }}
      >
        <FrameCorners className="inset-0" size="h-4 w-4" />
      </motion.div>
    </div>
  )
}
