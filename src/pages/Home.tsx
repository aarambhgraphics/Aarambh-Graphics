import { useEffect } from 'react'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { Navbar } from '../components/navigation/Navbar'
import { Hero } from '../components/hero/Hero'
import { About } from '../components/about/About'
import { Services } from '../components/services/Services'
import { Craft } from '../components/craft/Craft'
import { Portfolio } from '../components/portfolio/Portfolio'
import { ApertureIntro } from '../components/camera/ApertureIntro'
import { InkProgress } from '../components/ui/InkProgress'
import { Packages } from '../components/packages/Packages'
import { WhyUs } from '../components/layout/WhyUs'
import { Testimonials } from '../components/testimonials/Testimonials'
import { Contact } from '../components/contact/Contact'
import { Footer } from '../components/layout/Footer'
import { WhatsAppFab } from '../components/layout/WhatsAppFab'

export default function Home() {
  useSmoothScroll()
  // honour #section links on first load
  useEffect(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView()
  }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-espresso focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <ApertureIntro />
      <InkProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Craft />
        <Portfolio />
        <Packages />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
