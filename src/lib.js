import { createContext, useContext } from 'react'
import * as C from './config'
// glob imports never fail the build if a data file is missing (the site then just shows no products)
const first = g => Object.values(g)[0]
const siteRaw = first(import.meta.glob('../public/data/site.json', { eager: true, import: 'default' }))
const productsRaw = first(import.meta.glob('../public/data/products.json', { eager: true, import: 'default' }))

export const NOIMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"><rect width="800" height="1000" fill="#f4ecdf"/><g fill="none" stroke="#b9a58a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><rect x="270" y="400" width="260" height="200" rx="26"/><circle cx="345" cy="470" r="22"/><path d="M285 585l80-80 60 60 40-40 70 70"/></g><text x="400" y="690" text-anchor="middle" font-family="Georgia,serif" font-size="38" fill="#9a8870">No image</text></svg>`)

export const DEFAULT_SITE = {
  phone: C.WHATSAPP_NUMBER, phone_display: C.PHONE_DISPLAY, instagram: C.INSTAGRAM_URL,
  address1: C.ADDRESS_LINE1, address2: C.ADDRESS_LINE2, hours: C.HOURS, email: C.EMAIL || '',
  announcement: '', hero_eyebrow: 'Woollen & crochet · entirely by hand', hero_title: 'Every stitch,', hero_accent: 'made by hand,', hero_tail: 'made to last.',
  hero_text: 'Cosy hand-knit winter wear and blooming crochet keepsakes, made one stitch at a time.', hero_image: '', hero_image2: '',
  story_title: 'Made with yarn, needles & patience.', story_text: 'Every piece is hand-crocheted or hand-knit, never mass produced.', faqs: [],
}
export const SiteCtx = createContext(DEFAULT_SITE)
export const useSite = () => useContext(SiteCtx)

/* normalise image paths so a CMS path never breaks (spaces, missing slash, "public/" prefix) */
export const fixSrc = s => {
  if (!s || typeof s !== 'string') return ''
  s = s.trim()
  if (/^(https?:|data:|blob:)/i.test(s)) return s
  s = '/' + s.replace(/^(\.?\/)*(public\/)?/, '')
  return encodeURI(decodeURI(s))
}
const imgOf = i => fixSrc(typeof i === 'string' ? i : (i && (i.photo || i.image)) || '')
export const slug = x => x.id ? String(x.id) : (x.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
export const cleanProducts = d => {
  const list = Array.isArray(d) ? d : (d && d.products) || []
  return list.filter(x => x && x.name).map(x => {
    const p = { ...x, name: String(x.name).trim(), category: (x.category || '').toString().trim(), price: (x.price || '').toString().trim() }
    p.image = fixSrc(x.image)
    p.images = (x.images || []).map(imgOf).filter(Boolean)
    p.colors = (x.colors || []).filter(c => c && c.name).map(c => ({ ...c, images: [imgOf(c.image), ...(c.images || []).map(imgOf)].filter(Boolean) }))
    p.slug = slug(p)
    return p
  })
}
export const cleanSite = d => {
  const o = { ...DEFAULT_SITE }
  Object.entries(d || {}).forEach(([k, v]) => { if (v !== '' && v != null && !(Array.isArray(v) && !v.length)) o[k] = v })
  o.hero_image = fixSrc(o.hero_image); o.hero_image2 = fixSrc(o.hero_image2)
  return o
}
export const INITIAL_PRODUCTS = cleanProducts(productsRaw)
export const INITIAL_SITE = cleanSite(siteRaw)
export const photos = x => [...new Set([x.image, ...(x.images || [])].filter(Boolean))]
export const waLink = (phone, t) => `https://wa.me/${phone}?text=${encodeURIComponent(t)}`
export const key = s => (s || '').trim().toLowerCase()
