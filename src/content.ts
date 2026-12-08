/**
 * ALL WEBSITE CONTENT LIVES IN THIS FILE. Edit it and rebuild — no other file needs touching.
 *
 * Studio details come from the studio's Instagram (@aarambhadvertising) and its posted contact card.
 * Photography packages are transcribed from the studio's own price sheet.
 *
 * STILL TO REPLACE:
 *  - Every image below is an Unsplash STOCK placeholder, not the studio's work.
 *    Put the studio's photos in /public/images and use paths like '/images/wedding-01.webp'.
 *  - Testimonials: add real client reviews to the array (the section stays hidden while it is empty).
 *  - Printing prices: shown as "On request" until the studio publishes rates.
 */
import type { Settings, SiteData } from './lib/types'

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const SETTINGS: Settings = {
  studio_name: 'Aarambh',
  local_name: 'आरंभ',
  motto: 'अंत अस्ति प्रारंभ',
  proprietor: 'Heramb Vishwanath Garde',
  tagline: 'Graphics · Printing · Photography',
  logo_url: null,
  hero_headline: 'Crafting Memories.\nCreating Impressions.',
  hero_description:
    'Designing studio, flex printing and photography under one roof in Mangrulpir — from your visiting card to your wedding album.',
  hero_image_url: null,
  about_text:
    'Aarambh means “a beginning”. We opened our designing studio in Mangrulpir on Dec 27, 2022 to give every new beginning — a shop opening, a wedding, a brand — the design, print and photography it deserves. Flex banners and one-way vision are printed on our own large-format machine, and our designing studio handles everything from wedding invitations and visiting cards to complete photo shoots.',
  about_image_url: null,
  why_image_url: null,
  highlights: ['Design, print & photography in one studio', 'Our own large-format printing machine', 'Owner-led, personal service', 'Published package prices', 'Every beginning, beautifully made'],
  packages_note: null,
  phone: '+91 86058 36718',
  phone_alt: '+91 98340 20514',
  // shortcut: assumes the proprietor's main number takes WhatsApp; change here if the studio uses another
  whatsapp: '+91 86058 36718',
  email: 'aarambh2799@gmail.com',
  instagram_url: 'https://www.instagram.com/_harshgarde.film?hvrq=MXV2Z2NiMjc0YmV3OQ==',
  facebook_url: null,
  address: 'Santaji Nagar, New Sonkhas, Manoli Road,\nMangrulpir, Maharashtra',
  maps_url: 'https://maps.app.goo.gl/mzxg8nZEsnywPcuY7',
  business_hours: null,
}

const cat = (slug: string, name: string, i: number) => ({ id: slug, slug, name, sort_order: i })
const img = (id: string, category_id: string, title: string, i: number, featured = false) => ({
  id: `fx-${i}`,
  category_id,
  title,
  description: null,
  image_url: u(id, 1800),
  thumb_url: u(id, 800),
  storage_path: null,
  width: null,
  height: null,
  is_featured: featured,
  is_published: true,
  sort_order: i,
})
// The studio's own photos, served from /public/images.
const photo = (file: string, category_id: string, title: string, i: number, featured = false) => ({
  ...img('', category_id, title, i, featured),
  id: `ph-${i}`,
  image_url: `/images/${file}`,
  thumb_url: `/images/${file}`,
})

export const CONTENT: SiteData = {
  settings: {
    ...SETTINGS,
    hero_image_url: '/hero.jpg',
    about_image_url: u('1542038784456-1ea8e935640e', 1400),
    why_image_url: u('1511285560929-80b456fea0bc', 2400),
    packages_note: 'Drone & LED wall available on a per-day basis as required. Custom packages available.',
  },
  categories: [
    cat('weddings', 'Weddings', 1),
    cat('pre-weddings', 'Pre-Weddings', 2),
    cat('events', 'Events', 3),
    cat('portraits', 'Portraits', 4),
    cat('graphic-designs', 'Banners & Designs', 5),
  ],
  portfolio: [
    photo('wedding-01.jpg', 'weddings', 'Closer', 1, true),
    photo('pre-wedding-02.webp', 'pre-weddings', 'Forehead to Forehead', 2),
    photo('wedding-02.jpg', 'weddings', 'Bride & Groom', 3),
    photo('event-01.jpg', 'events', 'The Dive', 4),
    photo('portrait-01.jpg', 'portraits', 'Bridal Glow', 5),
    photo('banner-01.jpg', 'graphic-designs', 'Wedding Invitation', 6),
    photo('wedding-03.jpg', 'weddings', 'The Twirl', 7),
    photo('pre-wedding-05.webp', 'pre-weddings', 'Into the Blue', 8),
    photo('event-02.jpg', 'events', 'The Chase', 10),
    photo('portrait-03.jpg', 'portraits', 'In Pink & Gold', 11),
    photo('banner-02.jpg', 'graphic-designs', 'Wedding Banner', 12),
    photo('wedding-04.jpg', 'weddings', 'Sacred Fire', 13),
    photo('event-03.jpg', 'events', 'Full Stretch', 14),
    photo('wedding-05.webp', 'weddings', 'Smile', 16),
    photo('banner-03.jpg', 'graphic-designs', 'Shivjayanti Banner', 17),
    photo('pre-wedding-01.webp', 'pre-weddings', 'Under the Banyan', 18),
    photo('pre-wedding-04.webp', 'pre-weddings', 'By the Water', 19),
    photo('pre-wedding-03.webp', 'pre-weddings', 'Together', 20),
    photo('family-01.jpg', 'portraits', 'Little One', 21),
    photo('family-02.jpg', 'portraits', 'Up High', 22),
    photo('portrait-02.jpg', 'portraits', 'Mohini', 23),
    photo('portrait-04.jpg', 'portraits', 'Heritage', 24),
    photo('banner-04.jpg', 'graphic-designs', 'Social Media Designs', 25),
    photo('banner-05.jpg', 'graphic-designs', 'Shivaji Maharaj Poster', 26),
    photo('event-04.jpg', 'events', 'The Leap', 27),
  ],
  // Services listed on the studio's Instagram contact card and opening poster.
  services: [
    ['Graphic Designing', 'Logos, shop branding, invitations and social media creatives designed in-house.', '/images/banner-04.jpg'],
    ['Flex & Banner Printing', 'Large-format flex, banners and hoardings printed on our own machine, with crisp detail and lasting colour.', '/images/banner-03.jpg'],
    ['One-Way Vision Printing', 'See-through window and glass graphics for shops, offices and vehicles.', '/images/one-way-vision.jpg'],
    ['Wedding Cards', 'Invitation cards designed around your family, your traditions and your day.', '/images/banner-01.jpg'],
    ['Visiting Cards', 'Business cards and stationery that make a considered first impression.', '/images/visiting-card.jpg'],
    ['Wedding Photography', 'Traditional and candid coverage of every ritual, emotion and quiet in-between moment.', '/images/wedding-02.jpg'],
    ['Pre-Wedding Photography', 'Cinematic stories of the two of you, shot in places that feel like yours.', '/images/pre-wedding-02.webp'],
    ['Event Photography', 'Birthdays, receptions, openings and functions, captured discreetly and completely.', '/images/event-01.jpg'],
    ['Album Designing', 'Albums designed spread by spread, so the story reads beautifully for decades.', '/images/wedding-05.webp'],
  ].map(([title, description, image_url], i) => ({
    id: `svc-${i}`,
    title,
    description,
    image_url,
    is_active: true,
    sort_order: i,
  })),
  packages: [
    {
      id: 'pk-silver', category: 'photography', name: 'Silver Package', price: 33000, price_note: '2 day shoot', extra_day_price: 7000,
      description: 'Complete traditional coverage of your wedding celebrations.',
      features: ['Traditional Photography', 'Traditional Videography', 'Photo Album (200 Photos)', '20 Edited Photos', 'All Raw Photos', 'Edited Wedding Video (HD)', 'Calendar + Mini Album'],
      notes: null, image_url: null, is_featured: false, is_active: true, sort_order: 1,
    },
    {
      id: 'pk-gold', category: 'photography', name: 'Gold Package', price: 49000, price_note: '2 day shoot', extra_day_price: 10000,
      description: 'Traditional and candid storytelling, side by side.',
      features: ['Traditional Photography', 'Candid Photography', 'Traditional Videography', 'Photo Album (200–250 Photos)', '30 Edited Photos', 'All Raw Photos', 'Edited Wedding Video (HD)'],
      notes: null, image_url: null, is_featured: true, is_active: true, sort_order: 2,
    },
    {
      id: 'pk-diamond', category: 'photography', name: 'Diamond Package', price: 69000, price_note: '2 day shoot', extra_day_price: 15000,
      description: 'Our most complete experience, with cinematic film.',
      features: ['Traditional Photography', 'Candid Photography', 'Traditional Videography', 'Cinematography','Drone (One Day)', 'Photo Album (upto 300 photos)', 'Edited Cinematic Highlights (5 to 8 min)', '80 Edited Photos', 'All Raw Photos', 'Edited Wedding Video (HD)', '64 GB Pendrive', 'Calendar + Mini Album', '1 Surprise Gift for Bride & Groom'],
      notes: null, image_url: null, is_featured: false, is_active: true, sort_order: 3,
    },
    {
      id: 'pk-prewed', category: 'photography', name: 'Pre-Wedding', price: 29000, price_note: '2 day shoot',
      description: 'A cinematic pre-wedding story of the two of you.',
      features: ['1 Cinematographer', '1 Candid Photographer','Drone Shoot(1 Day)', '5-7 Minutes Cinematic Highlights', '50 Edited Photos', 'All Raw Photos' ],
      notes: 'Travelling, Stay & food will be at the client’s expense.', image_url: null, is_featured: false, is_active: true, sort_order: 4,
    },
    // Printing is quoted per job (size, quantity, material), so these show "On request".
    ...([
      ['Flex & Banner Printing', 'Flex banners, hoardings and shop boards in any size.', ['Designed in our studio', 'Printed on our large-format machine', 'Custom sizes']],
      ['Wedding Cards', 'Invitations designed and printed for your family function.', ['Invitation design to your requirement']],
      ['Visiting Cards', 'Business cards and stationery for shops and professionals.', ['Card design to your requirement']],
    ] as const).map(([name, description, features], i) => ({
      id: `pk-print-${i}`, category: 'printing' as const, name, price: null, price_note: 'Quoted by size, quantity & material',
      description, features: [...features],
      notes: null, image_url: null, is_featured: false, is_active: true, sort_order: i,
    })),
  ],
  // Add real reviews here; the testimonials section is hidden while this is empty.
  // e.g. { id: 't-1', customer_name: 'Name', service_category: 'Wedding Photography', review: '…', photo_url: null, is_published: true, sort_order: 1 }
  testimonials: [],
}
