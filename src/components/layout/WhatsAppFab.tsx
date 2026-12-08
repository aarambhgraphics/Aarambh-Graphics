import { motion } from 'framer-motion'
import { useSiteData } from '../../hooks/useSiteData'
import { waHref } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../ui/WhatsAppIcon'
import { ease } from '../animations'

/** Floating WhatsApp button; only shown once a real number is configured. */
export function WhatsAppFab() {
  const { settings } = useSiteData()
  const href = waHref(settings.whatsapp, `Hello ${settings.studio_name}, I would like to make an enquiry.`)
  if (!href.startsWith('http')) return null
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.4, duration: 0.8, ease }}
      className="group fixed right-5 bottom-5 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-espresso pr-[18px] pl-[18px] text-ivory shadow-[0_20px_40px_-15px_rgba(52,43,36,0.6)] transition-[gap,padding] duration-500 hover:gap-3 hover:pr-6 sm:right-8 sm:bottom-8"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 text-champagne" />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-[max-width] duration-500 group-hover:max-w-40">Chat with us</span>
    </motion.a>
  )
}
