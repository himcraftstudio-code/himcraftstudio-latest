const P = {width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false'}
const mk = d => () => <svg {...P}><path d={d}/></svg>
export const IconMenu = mk('M4 7h16M4 12h16M4 17h16')
export const IconClose = mk('M6 6l12 12M18 6L6 18')
export const IconHome = mk('M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10')
export const IconShop = mk('M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 0 1 6 0v2')
export const IconSpark = mk('M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z')
export const IconMail = mk('M3 6h18v12H3zM3 7l9 6 9-6')
export const IconChevL = mk('M15 5l-7 7 7 7')
export const IconChevR = mk('M9 5l7 7-7 7')
export const IconArrowL = mk('M19 12H5M11 6l-6 6 6 6')
export const IconArrowR = mk('M5 12h14M13 6l6 6-6 6')
export const IconImages = mk('M3 7h14v14H3zM7 3h14v14')
export const IconSearch = mk('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.5-4.5')
export const IconPhone = mk('M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9z')
export const IconPin = () => <svg {...P}><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
export const IconClock = () => <svg {...P}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
export const IconInsta = () => <svg {...P}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
export const IconWA = mk('M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z')
export const IconBox = () => <svg {...P}><path d="M21 16V8l-9-5-9 5v8l9 5 9-5zM3.3 7.5L12 12.5l8.7-5M12 12.5V21"/></svg>
export const IconHeart = ({filled}) => <svg {...P} fill={filled ? 'currentColor' : 'none'}><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.6 4.5 7 4.5c2 0 3.7 1.1 5 3 1.3-1.9 3-3 5-3 3.4 0 5.4 3.3 4.2 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"/></svg>
