export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

export function formatPrice(price: number | null): string {
  if (price == null) return 'On request'
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export type EnquiryFields = { name: string; phone: string; email: string; message: string }

/** Validate the enquiry form. Returns one message per invalid field (empty object = valid). */
export function validateEnquiry(e: EnquiryFields): Partial<Record<keyof EnquiryFields, string>> {
  const errors: Partial<Record<keyof EnquiryFields, string>> = {}
  if (!e.name.trim() || e.name.length > 120) errors.name = 'Please enter your name.'
  if (!/^[+\d][\d\s-]{6,19}$/.test(e.phone.trim())) errors.phone = 'Enter a phone number with at least 7 digits, e.g. +91 98765 43210.'
  if (e.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email.trim())) errors.email = 'Enter a valid email, or leave it blank.'
  if (!e.message.trim() || e.message.length > 3000) errors.message = 'Please tell us a little about what you need.'
  return errors
}
