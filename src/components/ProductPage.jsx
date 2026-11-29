import { useEffect, useRef, useState } from 'react'
import Img from './Img'
import ProductCard from './ProductCard'
import { useSite, waLink, photos, key, NOIMG } from '../lib'
import { IconHeart, IconArrowL, IconChevL, IconChevR, IconSpark, IconWA } from './Icons'

const NAMED = { pink: '#f4a6b7', red: '#d33a3a', blue: '#6aa5e0', yellow: '#f2c230', black: '#222', white: '#fff', green: '#4f9d62', purple: '#8e63c7', orange: '#f08a3c', brown: '#8a5a3b', cream: '#f3e7d3', grey: '#9a9a9a', gray: '#9a9a9a', maroon: '#7a2e48', beige: '#e5d3b8' }
const swatch = c => c.hex || NAMED[key(c.name)] || '#d9cfc4'
const DEFAULTS = [['Pink', '#f4a6b7'], ['Red', '#d33a3a'], ['Blue', '#6aa5e0'], ['Yellow', '#f2c230'], ['Black', '#222']].map(([name, hex]) => ({ name, hex, images: [] }))

export default function ProductPage({ products, slugParam, saved, toggle }) {
  const s = useSite()
  const p = products.find(x => x.slug === slugParam)
  const [col, setCol] = useState(null)
  const [note, setNote] = useState('')
  const [gi, setGi] = useState(0)
  const tr = useRef(null)
  useEffect(() => {
    if (p) document.title = `${p.name} | Him Craft Studio`
    return () => { document.title = 'Him Craft Studio | Handmade with Love' }
  }, [p])
  useEffect(() => { setGi(0); if (tr.current) tr.current.scrollLeft = 0 }, [col])
  if (!p) return <div className="w pp"><a className="back" href="/#catalog"><IconArrowL/> All pieces</a>
    <div className="empty"><h3>Piece not found</h3><p>This piece may have been removed.</p><a className="btn btn-dark" href="/#catalog">Browse the collection</a></div></div>
  const opts = p.colors.length ? p.colors : DEFAULTS
  const sel = opts.find(c => c.name === col)
  const base = photos(p).length ? photos(p) : [NOIMG]
  const pics = sel ? (sel.images.length ? sel.images : [NOIMG]) : base
  const go = i => tr.current && tr.current.scrollTo({ left: i * tr.current.clientWidth, behavior: 'smooth' })
  const related = products.filter(x => x !== p).sort((a, b) => (key(b.category) === key(p.category)) - (key(a.category) === key(p.category))).slice(0, 4)
  const link = waLink(s.phone, `Hi! I’d like to order: ${p.name}. Colour: ${col || 'Not specified'}. ${note}`)
  const on = saved.includes(p.name)
  return <div className="w pp">
    <a className="back" href="/#catalog"><IconArrowL/> All pieces</a>
    <div className="pgrid">
      <div className="pgal">
        <div className="gal">
          <div className="trk" ref={tr} onScroll={e => setGi(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {pics.map(u => <Img key={u} src={u} alt={p.name} loading="eager"/>)}
          </div>
          {pics.length > 1 && <>
            <button className="ib nv l" aria-label="Previous photo" onClick={() => go(Math.max(gi - 1, 0))}><IconChevL/></button>
            <button className="ib nv r" aria-label="Next photo" onClick={() => go(Math.min(gi + 1, pics.length - 1))}><IconChevR/></button>
            <div className="dots">{pics.map((u, i) => <button key={u} className={i === gi ? 'on' : ''} aria-label={'Photo ' + (i + 1)} onClick={() => go(i)}/>)}</div>
          </>}
        </div>
        {pics.length > 1 && <div className="thumbs">{pics.map((u, i) => <button key={u} className={i === gi ? 'on' : ''} aria-label={'Photo ' + (i + 1)} onClick={() => go(i)}><Img src={u} alt=""/></button>)}</div>}
      </div>
      <div className="pinfo">
        <span className="eyebrow">{p.category || 'Handmade'}</span>
        <h1>{p.name}</h1>
        <div className="pprice">{p.price || 'Made to order'}</div>
        {p.description && <p className="pdesc">{p.description}</p>}
        <div className="plabel">Colour {sel && <em>· {sel.name}</em>}</div>
        <div className="sw">
          <button className={!col ? 'on' : ''} onClick={() => setCol(null)}><i style={{ background: 'linear-gradient(135deg,#fff,#e8dccb)' }}/>Original</button>
          {opts.map(c => <button key={c.name} className={c.name === col ? 'on' : ''} onClick={() => setCol(c.name)}><i style={{ background: swatch(c) }}/>{c.name}</button>)}
        </div>
        {sel && !sel.images.length && <p className="cnote">No photo of {sel.name} yet. Order it and we’ll make it in this colour.</p>}
        <label className="nlabel">Size or notes (optional)<input value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. size M, gift wrap"/></label>
        <div className="pcta">
          <a className="btn btn-wa" href={link} target="_blank" rel="noopener noreferrer"><IconWA/> Order on WhatsApp</a>
          <button className="btn btn-line" onClick={() => toggle(p.name)}><IconHeart filled={on}/> {on ? 'Saved' : 'Save'}</button>
        </div>
        <ul className="perks"><li><IconSpark/> Handmade to order</li><li><IconSpark/> Custom colours &amp; sizes</li><li><IconSpark/> Delivered across India</li></ul>
      </div>
    </div>
    {related.length > 0 && <section style={{ padding: '56px 0 0' }}>
      <div className="sh"><span className="eyebrow c">You may also love</span><h2>More handmade pieces</h2></div>
      <div className="grid">{related.map((x, i) => <ProductCard key={x.slug} x={x} i={i} saved={saved} toggle={toggle}/>)}</div></section>}
    <div className="buy"><div><small>{p.category}</small><b>{p.price || 'Made to order'}</b></div><a className="btn btn-wa" href={link} target="_blank" rel="noopener noreferrer"><IconWA/> Order</a></div>
  </div>
}
