import Img from './Img'
import { photos } from '../lib'
import { IconHeart, IconImages } from './Icons'

export default function ProductCard({ x, saved, toggle, i = 0 }) {
  const n = photos(x).length, on = saved.includes(x.name)
  return <div className="card" style={{ animationDelay: Math.min(i, 8) * 45 + 'ms' }}>
    <a className="ca" href={'/product/' + x.slug}>
      <div className="ph"><Img src={x.image} alt={x.name}/></div>
      <div className="b"><small>{x.category || 'Handmade'}</small><h3>{x.name}</h3>{x.price && <div className="p">{x.price}</div>}</div>
    </a>
    {n > 1 && <span className="more"><IconImages/> {n}</span>}
    <button className={'hbtn' + (on ? ' on' : '')} aria-label={on ? 'Remove from saved' : 'Save'} onClick={() => toggle(x.name)}><IconHeart filled={on}/></button>
  </div>
}
