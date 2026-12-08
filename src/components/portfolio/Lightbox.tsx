import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { PortfolioImage } from '../../lib/types'
import { lockScroll } from '../../hooks/useSmoothScroll'
import { ease } from '../animations'

export function Lightbox({
  items,
  index,
  onChange,
  categoryName,
}: {
  items: PortfolioImage[]
  index: number | null
  onChange: (i: number | null) => void
  categoryName: (id: string | null) => string | undefined
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()
  const open = index !== null && !!items[index]
  const go = (d: number) => index !== null && onChange((index + d + items.length) % items.length)

  const goRef = useRef(go)
  goRef.current = go

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    lockScroll(true)
    const root = document.getElementById('root')
    if (root) root.inert = true // focus trap: Tab can't reach the page behind the viewer
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') goRef.current(1)
      if (e.key === 'ArrowLeft') goRef.current(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
      if (root) root.inert = false
      prevFocus?.focus({ preventScroll: true })
    }
  }, [open, onChange])

  const item = open ? items[index!] : null

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title ?? 'Image viewer'}
          className="fixed inset-0 z-[100] flex flex-col bg-espresso/95 text-ivory backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          onClick={(e) => e.target === e.currentTarget && onChange(null)}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <span className="label text-champagne">
              {index! + 1} / {items.length}
            </span>
            <button ref={closeRef} onClick={() => onChange(null)} className="p-2 hover:text-champagne" aria-label="Close viewer">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={item.id}
                src={item.image_url}
                alt={item.title ?? 'Portfolio image'}
                className="max-h-full max-w-full cursor-grab touch-pan-y object-contain select-none active:cursor-grabbing"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1)
                  else if (info.offset.x > 60) go(-1)
                }}
              />
            </AnimatePresence>
            {/* shutter flash on every new frame */}
            {!reduce && (
              <motion.div
                key={`flash-${item.id}`}
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-ivory"
                initial={{ opacity: 0.55 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            )}
            {items.length > 1 && (
              <>
                <button onClick={() => go(-1)} aria-label="Previous image" className="absolute left-2 hidden border border-ivory/30 p-3 transition-colors hover:border-champagne hover:text-champagne sm:left-6 sm:block">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={() => go(1)} aria-label="Next image" className="absolute right-2 hidden border border-ivory/30 p-3 transition-colors hover:border-champagne hover:text-champagne sm:right-6 sm:block">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          <div className="px-5 py-6 text-center sm:px-8">
            <p className="label text-champagne">{categoryName(item.category_id)}</p>
            {item.title && <p className="mt-2 font-serif text-2xl">{item.title}</p>}
            {item.description && <p className="mx-auto mt-1 max-w-xl text-sm text-ivory/60">{item.description}</p>}
            <p className="mt-3 text-xs text-ivory/60 sm:hidden">Swipe to browse</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
