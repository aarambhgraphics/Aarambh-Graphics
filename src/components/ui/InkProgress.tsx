import { motion, useScroll, useSpring } from 'framer-motion'
import { CMYK } from '../../lib/iris'

/** Reading progress drawn as a CMYK ink strip across the top of the page. */
export function InkProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      style={{ scaleX, backgroundImage: `linear-gradient(90deg, ${CMYK.join(', ')})` }}
    />
  )
}
