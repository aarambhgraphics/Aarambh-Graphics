/** Digits only, as wa.me expects (country code included, no +). */
export function waNumber(raw: string | null | undefined): string {
  return (raw ?? '').replace(/\D/g, '')
}

/**
 * WhatsApp deep link with a prefilled message.
 * Without a configured number we fall back to the contact form, never a fake number.
 */
export function waHref(number: string | null | undefined, message: string): string {
  const n = waNumber(number)
  if (n.length < 8) return '#contact'
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`
}

export const packageMessage = (name: string, category: string) =>
  `Hello, I am interested in your ${name} ${category} package. Please share more details.`

export const serviceMessage = (service: string) =>
  `Hello, I would like to know more about your ${service} service. Please share more details.`
