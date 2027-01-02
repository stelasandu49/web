import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import { localizedPath, siteConfig, type Locale } from '../config/site'
import { navigation, ui } from '../data/content'

export function SiteLayout({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false)
  const t = ui[locale]
  const items = navigation[locale]
  const opposite: Locale = locale === 'ro' ? 'ru' : 'ro'
  const current = useLocation()
  const segments = current.pathname.split('/').filter(Boolean).slice(1)
  const segment = segments[0] ?? ''
  const rest = segments.slice(1).join('/')
  const paired = locale === 'ro'
    ? ({ 'despre':'obo-mne','servicii':'uslugi','scalp':'scalp','rezultate':'rezultaty','recenzii':'otzyvy','recomandari':'produkty','cursuri':'obuchenie','articole':'stati','contact':'kontakty','confidentialitate':'privacy','cookies':'cookies' } as Record<string,string>)[segment] ?? segment
    : ({ 'obo-mne':'despre','uslugi':'servicii','scalp':'scalp','rezultaty':'rezultate','otzyvy':'recenzii','produkty':'recomandari','obuchenie':'cursuri','stati':'articole','kontakty':'contact','privacy':'confidentialitate','cookies':'cookies' } as Record<string,string>)[segment] ?? segment
  const pairedPath = [paired, rest].filter(Boolean).join('/')

  return <div className="site-shell">
    <a className="skip-link" href="#main-content">{locale === 'ro' ? 'Sari la conținut' : 'Перейти к содержанию'}</a>
    <header className="header">
      <Link className="brand" to={localizedPath(locale)} aria-label={siteConfig.brand}>
        <span className="brand-mark">SB</span>
        <span><strong>STELA BUTNARI</strong><small>HAIR SCIENCE · EDUCATION</small></span>
      </Link>
      <nav className={open ? 'nav nav-open' : 'nav'} aria-label={locale === 'ro' ? 'Navigare principală' : 'Основная навигация'}>
        {items.map(([label, path]) => <NavLink key={path} to={localizedPath(locale, path)} onClick={() => setOpen(false)} end={!path}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <div className="language-switch" aria-label="Language">
          <Link className={locale === 'ro' ? 'active' : ''} to={localizedPath('ro', locale === 'ro' ? [segment,rest].filter(Boolean).join('/') : pairedPath)}>RO</Link>
          <span>/</span>
          <Link className={locale === 'ru' ? 'active' : ''} to={localizedPath('ru', locale === 'ru' ? [segment,rest].filter(Boolean).join('/') : pairedPath)}>RU</Link>
        </div>
        <Link className="header-cta" to={localizedPath(locale, locale === 'ro' ? 'contact' : 'kontakty')}>{t.book}<ArrowRight size={15}/></Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
      </div>
    </header>
    <main id="main-content"><Outlet /></main>
    <footer className="footer">
      <Link className="brand footer-brand" to={localizedPath(locale)}><span className="brand-mark">SB</span><span><strong>STELA BUTNARI</strong><small>HAIR SCIENCE · EDUCATION</small></span></Link>
      <p>{t.footer}</p>
      <div className="footer-meta"><span>{t.location} · {siteConfig.phoneDisplay}</span>{siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}<a href={"https://wa.me/" + siteConfig.whatsappNumber + "?text=" + encodeURIComponent("Bună ziua! Aș dori să aflu mai multe detalii despre procedurile pentru păr pe care le oferiți, precum și despre prețurile acestora. Mulțumesc!")} target="_blank" rel="noreferrer">WhatsApp <ArrowRight size={15}/></a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} STELA BUTNARI</span><span><Link to={localizedPath(locale, locale === 'ro' ? 'confidentialitate' : 'privacy')}>{t.privacy}</Link> · <Link to={localizedPath(locale, 'cookies')}>{t.cookies}</Link></span></div>
    </footer>
  </div>
}
