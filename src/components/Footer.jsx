import { useSite, waLink } from '../lib'
import { IconHome, IconShop, IconSpark, IconMail, IconWA, IconInsta } from './Icons'

export default function Footer({ showNav = true }) {
  const s = useSite()
  return <>
    <footer>
      <div className="w fgrid">
        <div className="fb">
          <a className="logo" href="/" aria-label="Him Craft Studio home"><img src="/images/logo.png" alt="Him Craft Studio" width="120" height="64"/></a>
          <p>Handmade woollen creations, crafted one stitch at a time and inspired by the Himalayas.</p>
          <div className="soc">
            <a href={waLink(s.phone, 'Hi!')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><IconWA/></a>
            <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IconInsta/></a>
          </div>
        </div>
        <div className="fcols">
          <div className="fc"><h4>Shop</h4><a href="/#catalog">All pieces</a><a href="/#collections">Collections</a><a href="/#contact">Custom order</a></div>
          <div className="fc"><h4>Info</h4><a href="/#story">Our story</a><a href="/#how">How it works</a><a href="/#faq">FAQ</a></div>
          <div className="fc"><h4>Contact</h4><a href={`tel:+${s.phone}`}>{s.phone_display}</a><a href={waLink(s.phone, 'Hi!')} target="_blank" rel="noopener noreferrer">WhatsApp</a><span className="fh">{s.hours}</span></div>
        </div>
      </div>
      <div className="w fbot"><span>© {new Date().getFullYear()} Him Craft Studio · All pieces handmade to order</span><span className="fnote"><IconSpark/> Crafted in the Himalayas</span></div>
    </footer>
    {showNav && <nav className="bn" aria-label="Quick navigation">
      <a href="/"><IconHome/>Home</a>
      <a href="/#catalog"><IconShop/>Shop</a>
      <a className="c" href={waLink(s.phone, 'Hi!')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><IconWA/></a>
      <a href="/#how"><IconSpark/>How</a>
      <a href="/#contact"><IconMail/>Enquire</a>
    </nav>}
  </>
}
