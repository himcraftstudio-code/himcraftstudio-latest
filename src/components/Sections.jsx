import { useState } from 'react'
import Img from './Img'
import { useSite, waLink, key } from '../lib'
import { IconSpark, IconHeart, IconBox, IconPhone, IconWA, IconInsta, IconPin, IconClock } from './Icons'

export function Collections({ products, setFilter }) {
  const g = new Map()
  products.forEach(x => { const c = x.category; if (!c) return; const k = key(c), v = g.get(k) || { name: c, n: 0, img: '' }; v.n++; if (!v.img && x.image) v.img = x.image; g.set(k, v) })
  const items = [...g.values()]
  if (!items.length) return null
  return <section id="collections" className="alt"><div className="w">
    <div className="sh rv"><span className="eyebrow c">Our collections</span><h2>Shop by category</h2><p>Timeless pieces for every season and every occasion.</p></div>
    <div className="rail rv">
      {items.map(c => <a className="col" key={c.name} href="#catalog" onClick={() => setFilter(c.name)}>
        <div className="im"><Img src={c.img} alt={c.name}/></div><h3>{c.name}</h3><span>{c.n} {c.n === 1 ? 'piece' : 'pieces'}</span></a>)}
      <a className="col" href="#contact"><div className="im custom"><IconSpark/><b>Custom</b></div><h3>Made for you</h3><span>Your idea, your colours</span></a>
    </div></div></section>
}

export function Story() {
  const s = useSite()
  return <section id="story"><div className="w story">
    <div className="sfig rv"><div className="pane"><img src="/images/logo.png" alt="Him Craft Studio" loading="lazy"/></div></div>
    <div className="rv">
      <span className="eyebrow">Our story</span>
      <h2>{s.story_title}</h2>
      <p className="lead2">{s.story_text}</p>
      <div className="pills">
        <div className="pill"><i><IconHeart/></i><div><b>Made with care</b><span>Individually hand-crocheted or hand-knit. No mass production.</span></div></div>
        <div className="pill"><i><IconSpark/></i><div><b>Made to order</b><span>Crafted fresh once you enquire, in your colours and size.</span></div></div>
        <div className="pill"><i><IconBox/></i><div><b>Delivered across India</b><span>We confirm shipping to your pin code on WhatsApp.</span></div></div>
      </div>
    </div></div></section>
}

const STEPS = [['Tell us what you love', 'Browse the collection and message us on WhatsApp.'], ['Pick colours & size', 'Most pieces are made to order, so you choose what suits you.'], ['Made just for you', 'Hand-crocheted or hand-knit, one stitch at a time.'], ['Delivered to your door', 'We confirm shipping to your pin code and send it across India.']]
export const Steps = () => <section id="how" className="alt"><div className="w">
  <div className="sh rv"><span className="eyebrow c">The art of handmade</span><h2>From your idea to your doorstep</h2></div>
  <div className="steps rv">{STEPS.map(([t, d], i) => <div className="st" key={t}><b>0{i + 1}</b><div><h3>{t}</h3><p>{d}</p></div></div>)}</div>
</div></section>

export function Faq() {
  const s = useSite()
  if (!s.faqs || !s.faqs.length) return null
  return <section id="faq"><div className="w">
    <div className="sh rv"><span className="eyebrow c">Good to know</span><h2>Questions, answered</h2></div>
    <div className="faq rv">{s.faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
  </div></section>
}

export function Contact() {
  const s = useSite()
  const [f, setF] = useState({ n: '', p: 'Something custom', m: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const send = () => window.open(waLink(s.phone, `Hi! I’m ${f.n || 'a customer'}. Interested in: ${f.p}. ${f.m}`), '_blank')
  return <section id="contact" style={{ paddingTop: 0 }}><div className="w"><div className="contact rv">
    <div>
      <span className="eyebrow">Get in touch</span>
      <h2>Have a question, or want something custom?</h2>
      <p>Send an enquiry and we’ll reply with pricing, availability and delivery timelines.</p>
      <div className="cinfo">
        <a className="crow" href={`tel:+${s.phone}`}><i><IconPhone/></i><span><b>{s.phone_display}</b><small>Call or WhatsApp</small></span></a>
        <a className="crow" href={waLink(s.phone, 'Hi!')} target="_blank" rel="noopener noreferrer"><i><IconWA/></i><span><b>Chat on WhatsApp</b><small>The quickest way to order</small></span></a>
        <a className="crow" href={s.instagram} target="_blank" rel="noopener noreferrer"><i><IconInsta/></i><span><b>Instagram</b><small>Follow for new pieces</small></span></a>
        <div className="crow"><i><IconPin/></i><span><b>{s.address1}</b><small>{s.address2}</small></span></div>
        <div className="crow"><i><IconClock/></i><span><b>Open hours</b><small>{s.hours}</small></span></div>
      </div>
    </div>
    <form className="cform" onSubmit={e => { e.preventDefault(); send() }}>
      <label>Your name<input value={f.n} onChange={set('n')} autoComplete="name" placeholder="Your name"/></label>
      <label>Interested in<select value={f.p} onChange={set('p')}>{['Something custom', 'Flower bouquet', 'Keychain', 'Bag', 'Winter wear', 'Home décor'].map(o => <option key={o}>{o}</option>)}</select></label>
      <label>Message<textarea rows={3} value={f.m} onChange={set('m')} placeholder="Colours, size, occasion…"/></label>
      <button className="btn btn-wa" type="submit"><IconWA/> Send on WhatsApp</button>
    </form>
  </div></div></section>
}
