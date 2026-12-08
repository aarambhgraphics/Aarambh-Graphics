import { FacebookIcon, InstagramIcon } from '../ui/WhatsAppIcon'
import { useSiteData } from '../../hooks/useSiteData'
import { NAV_LINKS, onAnchorClick } from '../navigation/Navbar'
import { Logo } from '../ui/Logo'
import { Divider } from '../animations'

export function Footer() {
  const { settings, services } = useSiteData()
  const year = new Date().getFullYear()
  return (
    <footer id="site-footer" className="bg-espresso pt-24 pb-10 text-ivory">
      <div className="container-lux">
        <p className="max-w-4xl font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-[1] font-normal">
          Crafted with care, <span className="text-champagne italic">made to be remembered.</span>
        </p>
        <Divider className="mt-16 bg-ivory/20" />

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo settings={settings} />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">
              A designing studio for graphic design, flex printing and photography in Mangrulpir.
            </p>
            {settings.proprietor && <p className="mt-3 text-sm text-ivory/60">Proprietor: {settings.proprietor}</p>}
            {settings.motto && (
              <p lang="mr" className="font-deva mt-6 text-xl text-champagne">
                {settings.motto}
              </p>
            )}
            <div className="mt-6 flex gap-3">
              {settings.instagram_url && (
                <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="border border-ivory/20 p-2.5 transition-colors hover:border-champagne hover:text-champagne">
                  <InstagramIcon className="h-4 w-4" />
                </a>
              )}
              {settings.facebook_url && (
                <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="border border-ivory/20 p-2.5 transition-colors hover:border-champagne hover:text-champagne">
                  <FacebookIcon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <FooterCol title="Explore" className="lg:col-span-2">
            {NAV_LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={onAnchorClick} className="link-lux !font-normal text-ivory/70 hover:text-ivory">
                  {label}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Services" className="lg:col-span-3">
            {services.slice(0, 8).map((s) => (
              <li key={s.id}>
                <a href="#services" onClick={onAnchorClick} className="link-lux !font-normal text-ivory/70 hover:text-ivory">
                  {s.title}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contact" className="lg:col-span-3">
            {[settings.phone, settings.phone_alt].filter(Boolean).map((p) => (
              <li key={p}>
                <a href={`tel:${p!.replace(/\s/g, '')}`} className="text-ivory/70 hover:text-ivory">{p}</a>
              </li>
            ))}
            {settings.email && <li><a href={`mailto:${settings.email}`} className="text-ivory/70 hover:text-ivory">{settings.email}</a></li>}
            {settings.address && <li className="whitespace-pre-line text-ivory/70">{settings.address}</li>}
            {settings.business_hours && <li className="whitespace-pre-line text-ivory/70">{settings.business_hours}</li>}
            <li>
              <a href="#contact" onClick={onAnchorClick} className="link-lux text-champagne">Send an enquiry</a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/60 sm:flex-row">
          <p>© {year} {settings.studio_name} Graphics & Printing. All rights reserved.</p>
          <p>Graphics · Printing · Photography</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <p className="label mb-6 text-champagne">{title}</p>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  )
}
