export type Settings = {
  studio_name: string
  /** name in Devanagari, shown as the wordmark accent */
  local_name: string | null
  motto: string | null
  proprietor: string | null
  tagline: string | null
  logo_url: string | null
  hero_headline: string
  hero_description: string
  hero_image_url: string | null
  about_text: string | null
  about_image_url: string | null
  why_image_url: string | null
  highlights: string[]
  packages_note: string | null
  phone: string | null
  phone_alt: string | null
  whatsapp: string | null
  email: string | null
  instagram_url: string | null
  facebook_url: string | null
  address: string | null
  maps_url: string | null
  business_hours: string | null
}

export type Category = { id: string; slug: string; name: string; sort_order: number }

export type PortfolioImage = {
  id: string
  category_id: string | null
  title: string | null
  description: string | null
  image_url: string
  thumb_url: string | null
  storage_path: string | null
  width: number | null
  height: number | null
  is_featured: boolean
  is_published: boolean
  sort_order: number
}

export type Service = {
  id: string
  title: string
  description: string | null
  image_url: string | null
  is_active: boolean
  sort_order: number
}

export type PackageCategory = 'photography' | 'printing'

export type Package = {
  id: string
  category: PackageCategory
  name: string
  price: number | null
  price_note: string | null
  /** add-on price for one more shoot day beyond the included days */
  extra_day_price?: number | null
  description: string | null
  features: string[]
  notes: string | null
  image_url: string | null
  is_featured: boolean
  is_active: boolean
  sort_order: number
}

export type Testimonial = {
  id: string
  customer_name: string
  service_category: string | null
  review: string
  photo_url: string | null
  is_published: boolean
  sort_order: number
}

export type EnquiryStatus = 'new' | 'contacted' | 'completed'

export type Enquiry = {
  id: string
  name: string
  phone: string
  email: string | null
  service: string | null
  message: string
  status: EnquiryStatus
  created_at: string
}

export type SiteData = {
  settings: Settings
  categories: Category[]
  portfolio: PortfolioImage[]
  services: Service[]
  packages: Package[]
  testimonials: Testimonial[]
}
