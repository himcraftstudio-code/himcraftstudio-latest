import { NOIMG } from '../lib'
/* Never shows a broken-image icon: any failed URL becomes the "No image" placeholder */
export default function Img({ src, alt = '', ...p }) {
  return <img src={src || NOIMG} alt={alt} loading="lazy" decoding="async" {...p}
    onError={e => { if (e.currentTarget.dataset.f) return; e.currentTarget.dataset.f = '1'; e.currentTarget.src = NOIMG }}/>
}
