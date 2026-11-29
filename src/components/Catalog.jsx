import { useState } from 'react'
import { useSite, waLink, key } from '../lib'
import ProductCard from './ProductCard'
import { IconSearch } from './Icons'

export default function Catalog({ products, filter, setFilter, saved, toggle }) {
  const s = useSite()
  const [q, setQ] = useState('')
  const cats = ['All', ...new Map(products.filter(x => x.category).map(x => [key(x.category), x.category])).values()]
  const list = products.filter(x => (filter === 'All' || key(x.category) === key(filter)) && (!q.trim() || (x.name + ' ' + x.category + ' ' + (x.description || '')).toLowerCase().includes(q.trim().toLowerCase())))
  return <section id="catalog">
    <div className="w">
      <div className="sh rv"><span className="eyebrow c">The catalog</span><h2>Handmade pieces to love</h2><p>Every piece is made by hand, in your choice of colours.</p></div>
      <div className="tools">
        <label className="search"><IconSearch/><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search pieces…" aria-label="Search pieces"/></label>
        <div className="chips">{cats.map(c => <button key={c} className={'chip' + (key(c) === key(filter) ? ' on' : '')} onClick={() => setFilter(c)}>{c}</button>)}</div>
      </div>
      <div className="grid">{list.map((x, i) => <ProductCard key={x.slug + i} x={x} i={i} saved={saved} toggle={toggle}/>)}</div>
      {!list.length && <div className="empty"><h3>{products.length ? 'No pieces found' : 'Our collection is being updated'}</h3>
        <p>Tell us what you have in mind and we’ll make it for you.</p>
        <a className="btn btn-wa" href={waLink(s.phone, 'Hi Him Craft Studio, I have an enquiry.')} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div>}
    </div>
  </section>
}
