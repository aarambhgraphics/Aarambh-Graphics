import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useSiteData } from '../../hooks/useSiteData'
import { lockScroll, scrollToHash } from '../../hooks/useSmoothScroll'
import { waHref } from '../../lib/whatsapp'
import { cn } from '../../lib/utils'
import { ease } from '../animations'
import { Logo } from '../ui/Logo'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'
import { INTRO_OFFSET } from '../camera/ApertureIntro'

export const NAV_LINKS = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Portfolio', '#portfolio'],
  ['Packages', '#packages'],
  ['Contact', '#contact'],
] as const

export function onAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  e.preventDefault()
  scrollToHash(href)
}

export function Navbar() {
  const { settings } = useSiteData()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    lockScroll(open)
    // keep keyboard focus inside the open menu
    for (const id of ['main', 'site-footer']) {
      const el = document.getElementById(id)
      if (el) el.inert = open
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  const wa = waHref(settings.whatsapp, `Hello ${settings.studio_name}, I would like to make an enquiry.`)

  return (
    <>
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease, delay: INTRO_OFFSET + 0.6 }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500',
        open ? 'text-espresso' : scrolled ? 'bg-ivory/85 text-espresso shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'text-ivory',
      )}
    >
      <nav aria-label="Main" className="container-lux flex h-[72px] items-center justify-between gap-6">
        <a href="#top" onClick={onAnchorClick} className="relative z-10">
          <Logo settings={settings} />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={onAnchorClick} className="link-lux text-[13px] font-medium tracking-wide">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={wa}
            onClick={onAnchorClick}
            target={wa.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className={cn('btn hidden !px-5 !py-2.5 sm:inline-flex', solid ? 'btn-dark' : 'btn-outline')}
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Enquire</span>
          </a>
          <button
            type="button"
            className="relative z-10 -mr-2 p-2 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
    </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-ivory px-6 pt-28 pb-10 text-espresso lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map(([label, href], i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease }}
                >
                  <a
                    href={href}
                    onClick={(e) => {
                      setOpen(false)
                      onAnchorClick(e)
                    }}
                    className="flex items-baseline gap-4 border-b border-line py-3 font-serif text-4xl"
                  >
                    <span className="label text-bronze">0{i + 1}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={wa} onClick={(e) => (setOpen(false), onAnchorClick(e))} target={wa.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="btn btn-dark mt-auto">
              <WhatsAppIcon className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
