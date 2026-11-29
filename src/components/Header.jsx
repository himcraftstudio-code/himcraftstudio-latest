import { useEffect, useState } from 'react'
import { useSite, waLink } from '../lib'
import { IconMenu, IconClose, IconHeart, IconArrowR, IconWA } from './Icons'

const L = [['Shop', '/#catalog'], ['Collections', '/#collections'], ['Our story', '/#story'], ['How it works', '/#how'], ['Contact', '/#contact']]
const Logo = () => <a className="logo" href="/" aria-label="Him Craft Studio home"><img src="/images/logo.png" alt="Him Craft Studio" width="120" height="64"/></a>

export default function Header({ saved, onSend }) {
  const s = useSite()
  const [open, setOpen] = useState(false)
  const [sc, setSc] = useState(false)
  useEffect(() => {
    const f = () => setSc(window.scrollY > 8)
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  return <>
    {s.announcement && <div className="ann">{s.announcement}</div>}
    <header className={sc ? 'scrolled' : ''}>
      <div className="w hd">
        <div className="l">
          <button className="ib mbtn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><IconMenu/></button>
          <nav className="dnav">{L.slice(0, 3).map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
        </div>
        <Logo/>
        <div className="r">
          <nav className="dnav">{L.slice(3).map(([t, h]) => <a key={h} href={h}>{t}</a>)}</nav>
          {saved > 0 && <button className="sv" onClick={onSend} aria-label="Send saved items on WhatsApp"><IconHeart filled/> {saved}</button>}
          <a className="ib wa-ib" href={waLink(s.phone, 'Hi Him Craft Studio!')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><IconWA/></a>
        </div>
      </div>
    </header>
    <div className={'scrim' + (open ? ' on' : '')} onClick={() => setOpen(false)}/>
    <aside className={'drawer' + (open ? ' open' : '')} aria-hidden={!open}>
      <div className="dtop"><Logo/><button className="ib" aria-label="Close menu" onClick={() => setOpen(false)}><IconClose/></button></div>
      <nav onClick={() => setOpen(false)}>{L.map(([t, h]) => <a key={h} href={h}>{t}<IconArrowR/></a>)}</nav>
      <div className="dfoot">
        <a className="btn btn-wa" href={waLink(s.phone, 'Hi Him Craft Studio!')} target="_blank" rel="noopener noreferrer"><IconWA/> Chat on WhatsApp</a>
        <a className="btn btn-line" href={`tel:+${s.phone}`}>{s.phone_display}</a>
      </div>
    </aside>
  </>
}
