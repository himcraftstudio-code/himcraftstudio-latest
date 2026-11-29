import Img from './Img'
import { useSite, waLink, key } from '../lib'
import { IconSpark } from './Icons'

const WORDS = ['Hand-crocheted', 'Hand-knit', 'Made to order', 'Custom colours', 'Made with patience']

export default function Hero({ products }) {
  const s = useSite()
  const cats = new Set(products.map(p => key(p.category)).filter(Boolean)).size
  const first = products.find(p => p.image)
  const row = [...WORDS, ...WORDS]
  return <>
    <div className="w hero">
      <div className="rv">
        <span className="eyebrow">{s.hero_eyebrow}</span>
        <h1>{s.hero_title} <em>{s.hero_accent}</em> {s.hero_tail}</h1>
        <p className="lead">{s.hero_text}</p>
        <div className="cta">
          <a className="btn btn-dark" href="#catalog">Shop the collection</a>
          <a className="btn btn-line" href={waLink(s.phone, 'Hi Him Craft Studio! I’d like to order.')} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
        </div>
        <div className="trustr">
          <div><b>{products.length || '–'}</b><span>Pieces</span></div>
          <div><b>{cats || '–'}</b><span>Collections</span></div>
          <div><b>100%</b><span>Handmade</span></div>
        </div>
      </div>
      <div className="hv rv">
        <div className="arch"><Img src={s.hero_image || (first && first.image)} alt="Handmade crochet by Him Craft Studio" loading="eager"/></div>
        <div className="mini"><Img src={s.hero_image2} alt="" loading="eager"/></div>
        <div className="badge"><b>100%</b><span>Handmade</span></div>
      </div>
    </div>
    <div className="strip" aria-hidden="true"><div className="track">
      {[0, 1].map(k => <div className="tset" key={k}>{row.map((w, i) => <span key={i}>{w}<IconSpark/></span>)}</div>)}
    </div></div>
  </>
}
