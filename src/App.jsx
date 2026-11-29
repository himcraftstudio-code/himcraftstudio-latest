import { useEffect, useState } from 'react'
import { SiteCtx, INITIAL_PRODUCTS, INITIAL_SITE, cleanProducts, cleanSite, waLink } from './lib'
import Header from './components/Header'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import ProductPage from './components/ProductPage'
import { Collections, Story, Steps, Faq, Contact } from './components/Sections'
import Footer from './components/Footer'
import Debug from './components/Debug'

const here = () => ({ path: location.pathname, hash: location.hash })
const getJson = u => fetch(u, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json() })

export default function App() {
  // Products and site text are bundled at build time (always available) and refreshed from /data/*.json
  const [products, setProducts] = useState(INITIAL_PRODUCTS)
  const [site, setSite] = useState(INITIAL_SITE)
  const [source, setSource] = useState('bundled')
  const [filter, setFilter] = useState('All')
  const [saved, setSaved] = useState([])
  const [loc, setLoc] = useState(here())
  const toggle = t => setSaved(s => (s.includes(t) ? s.filter(x => x !== t) : [...s, t]))
  const m = loc.path.match(/^\/product\/([^/]+)\/?$/)

  useEffect(() => {
    Promise.allSettled([getJson('/data/products.json'), getJson('/data/site.json')]).then(([p, s]) => {
      if (p.status === 'fulfilled') { const l = cleanProducts(p.value); if (l.length) { setProducts(l); setSource('live') } }
      if (s.status === 'fulfilled') setSite(cleanSite(s.value))
    })
  }, [])

  // tiny client-side router: same-site links open without a full reload
  useEffect(() => {
    const go = to => { history.pushState({}, '', to); setLoc(here()) }
    const click = e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href]')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const u = new URL(a.href, location.href)
      if (u.origin !== location.origin || u.pathname.startsWith('/admin')) return
      e.preventDefault(); go(u.pathname + u.search + u.hash)
    }
    const pop = () => setLoc(here())
    document.addEventListener('click', click); addEventListener('popstate', pop)
    return () => { document.removeEventListener('click', click); removeEventListener('popstate', pop) }
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      let el = null
      try { el = loc.hash && document.querySelector(loc.hash) } catch { /* bad hash */ }
      el ? el.scrollIntoView({ behavior: 'smooth' }) : window.scrollTo(0, 0)
    }, 60)
    return () => clearTimeout(t)
  }, [loc])

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.1 })
    document.querySelectorAll('.rv').forEach(e => io.observe(e))
    const safety = setTimeout(() => document.querySelectorAll('.rv').forEach(e => e.classList.add('in')), 2500)
    return () => { io.disconnect(); clearTimeout(safety) }
  }, [loc.path, products.length])

  return <SiteCtx.Provider value={site}>
    <Header saved={saved.length} onSend={() => window.open(waLink(site.phone, 'Hi! I’d like to enquire about: ' + saved.join(', ')), '_blank')}/>
    <main>
      {m ? <ProductPage key={m[1]} products={products} slugParam={decodeURIComponent(m[1])} saved={saved} toggle={toggle}/> : <>
        <Hero products={products}/>
        <Catalog products={products} filter={filter} setFilter={setFilter} saved={saved} toggle={toggle}/>
        <Collections products={products} setFilter={setFilter}/>
        <Story/><Steps/><Faq/><Contact/>
      </>}
    </main>
    <Footer showNav={!m}/>
    {location.search.includes('debug') && <Debug products={products} source={source}/>}
  </SiteCtx.Provider>
}
