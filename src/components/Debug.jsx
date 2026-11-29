import { useEffect, useState } from 'react'
/* open the site with ?debug at the end of the address to see what data and images load */
export default function Debug({ products, source }) {
  const [res, setRes] = useState({})
  useEffect(() => {
    products.forEach(p => [p.image, ...p.images].filter(Boolean).forEach(u => {
      const im = new Image(); im.onload = () => setRes(r => ({ ...r, [u]: 'ok' })); im.onerror = () => setRes(r => ({ ...r, [u]: 'MISSING' })); im.src = u
    }))
  }, [products])
  return <div className="dbg"><b>Debug</b> · {products.length} products · data: {source}
    {products.map(p => <div key={p.slug}>{p.name} → {[p.image, ...p.images].filter(Boolean).map(u => <span key={u} className={res[u] === 'MISSING' ? 'bad' : ''}> {u} [{res[u] || '…'}]</span>)}</div>)}</div>
}
