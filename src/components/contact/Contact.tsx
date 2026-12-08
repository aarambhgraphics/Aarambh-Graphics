import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useSiteData } from '../../hooks/useSiteData'
import { validateEnquiry, type EnquiryFields } from '../../lib/utils'
import { waHref } from '../../lib/whatsapp'
import { ease, Reveal } from '../animations'
import { SectionHeading } from '../ui/SectionHeading'
import { InstagramIcon, WhatsAppIcon } from '../ui/WhatsAppIcon'

const EMPTY = { name: '', phone: '', email: '', service: '', message: '' }

export function Contact() {
  const { settings, services } = useSiteData()
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof EnquiryFields, string>>>({})
  const formRef = useRef<HTMLFormElement>(null)

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    // clear a field's error as soon as the visitor starts fixing it
    if (k in fieldErrors) setFieldErrors(({ [k as keyof EnquiryFields]: _, ...rest }) => rest)
  }
  // shared props that wire a field to its inline error message
  const a11y = (k: keyof EnquiryFields) => ({
    id: `enq-${k}`,
    name: k,
    'aria-invalid': !!fieldErrors[k] || undefined,
    'aria-describedby': fieldErrors[k] ? `enq-${k}-error` : undefined,
  })

  const enquiryText = () =>
    [
      `Hello, I'm ${form.name.trim()}.`,
      form.service && `I'm interested in: ${form.service}.`,
      form.message.trim(),
      `Phone: ${form.phone.trim()}`,
      form.email.trim() && `Email: ${form.email.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

  // Static site: the enquiry is handed to WhatsApp (preferred) or the visitor's email app.
  function submit(e: FormEvent) {
    e.preventDefault()
    const errors = validateEnquiry(form)
    setFieldErrors(errors)
    const first = Object.keys(errors)[0]
    if (first) {
      setStatus('idle')
      formRef.current?.querySelector<HTMLElement>(`#enq-${first}`)?.focus()
      return
    }
    const wa = waHref(settings.whatsapp, enquiryText())
    const target = wa.startsWith('http')
      ? wa
      : settings.email
        ? `mailto:${settings.email}?subject=${encodeURIComponent(`Enquiry: ${form.service || 'General'}`)}&body=${encodeURIComponent(enquiryText())}`
        : null
    if (!target) {
      setStatus('error')
      setError('Online enquiries are not set up yet — please call or visit the studio.')
      return
    }
    window.open(target, '_blank', 'noopener')
    setStatus('sent')
  }

  const hasWa = waHref(settings.whatsapp, '').startsWith('http')

  const details = [
    settings.phone && { icon: Phone, label: 'Phone', value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, '')}` },
    settings.phone_alt && { icon: Phone, label: 'Alternate phone', value: settings.phone_alt, href: `tel:${settings.phone_alt.replace(/\s/g, '')}` },
    settings.email && { icon: Mail, label: 'Email', value: settings.email, href: `mailto:${settings.email}` },
    hasWa && settings.whatsapp && { icon: WhatsAppIcon, label: 'WhatsApp', value: settings.whatsapp, href: waHref(settings.whatsapp, 'Hello!') },
    settings.instagram_url && { icon: InstagramIcon, label: 'Instagram', value: settings.instagram_url.replace(/^https?:\/\/(www\.)?instagram\.com\//, '@').replace(/[?#].*$/, '').replace(/\/$/, ''), href: settings.instagram_url },
    settings.address && { icon: MapPin, label: 'Studio', value: settings.address, href: settings.maps_url ?? undefined },
    settings.business_hours && { icon: Clock, label: 'Hours', value: settings.business_hours },
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href?: string }[]

  return (
    <section id="contact" className="py-28 sm:py-40">
      <div className="container-lux">
        <SectionHeading index="07" label="Get in Touch" title={"Let's Create Something\nBeautiful Together."} />

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            {details.length ? (
              <ul className="space-y-8">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex gap-5">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-bronze" />
                    <div className="min-w-0">
                      <p className="label text-taupe">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="link-lux mt-1 font-serif text-xl !font-medium whitespace-pre-line [overflow-wrap:anywhere] sm:text-2xl">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-1 font-serif text-xl whitespace-pre-line sm:text-2xl">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
                {settings.maps_url && (
                  <li>
                    <a href={settings.maps_url} target="_blank" rel="noopener noreferrer" className="link-lux text-sm text-bronze">
                      Open in Google Maps <ArrowRight className="h-4 w-4" />
                    </a>
                  </li>
                )}
              </ul>
            ) : (
              <p className="font-serif text-2xl text-taupe italic">Send us a note and we’ll be in touch shortly.</p>
            )}
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-7 lg:col-start-6">
            <form ref={formRef} onSubmit={submit} noValidate className="grid gap-x-8 gap-y-8 bg-card p-7 sm:grid-cols-2 sm:p-12">
              <Field id="enq-name" label="Your name" required error={fieldErrors.name}>
                <input className="field" autoComplete="name" value={form.name} onChange={set('name')} maxLength={120} required {...a11y('name')} />
              </Field>
              <Field id="enq-phone" label="Phone number" required error={fieldErrors.phone}>
                <input className="field" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={set('phone')} maxLength={20} required {...a11y('phone')} />
              </Field>
              <Field id="enq-email" label="Email (optional)" error={fieldErrors.email}>
                <input className="field" type="email" autoComplete="email" value={form.email} onChange={set('email')} maxLength={200} {...a11y('email')} />
              </Field>
              <Field id="enq-service" label="Service interested in">
                <select id="enq-service" name="service" className="field" value={form.service} onChange={set('service')}>
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                  <option>Other</option>
                </select>
              </Field>
              <Field id="enq-message" label="Message" required error={fieldErrors.message} className="sm:col-span-2">
                <textarea className="field min-h-32 resize-y" value={form.message} onChange={set('message')} maxLength={3000} required {...a11y('message')} />
              </Field>

              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" className="btn btn-dark">
                  {hasWa && <WhatsAppIcon className="h-4 w-4" />}
                  <span>{hasWa ? 'Send on WhatsApp' : 'Send Enquiry'}</span>
                </button>
                <span className="text-xs text-taupe">{hasWa ? 'Opens WhatsApp with your message ready to send.' : settings.email ? 'Opens your email app with your message ready to send.' : ''}</span>
              </div>

              <AnimatePresence>
                {(status === 'sent' || status === 'error') && (
                  <motion.p
                    role={status === 'error' ? 'alert' : 'status'}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                    className={`flex items-start gap-3 text-sm sm:col-span-2 ${status === 'sent' ? 'text-bronze' : 'text-[#9a3b2a]'}`}
                  >
                    {status === 'sent' && <CheckCircle2 className="h-5 w-5 shrink-0" />}
                    {status === 'sent' ? 'Your message is ready — just press send in the window that opened. We’ll reply soon.' : error}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  required,
  error,
  className,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label block text-taupe">
        {label}
        {required && (
          <span className="text-bronze" aria-hidden>
            {' '}*
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[13px] text-[#9a3b2a]">
          {error}
        </p>
      )}
    </div>
  )
}
