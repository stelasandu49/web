import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { Locale } from '../config/site'

type Props = { title: string; description: string; locale: Locale }

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`
  let element = document.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    if (property) element.setAttribute('property', name)
    else element.name = name
    document.head.appendChild(element)
  }
  element.content = content
}

function localePath(pathname: string, locale: Locale) {
  const parts = pathname.split('/').filter(Boolean)
  const source = parts[0] === 'ru' ? 'ru' : 'ro'
  const slugs: Record<string, string> = source === 'ro'
    ? {despre:'obo-mne',servicii:'uslugi',rezultate:'rezultaty',recenzii:'otzyvy',recomandari:'produkty',cursuri:'obuchenie',articole:'stati',contact:'kontakty',confidentialitate:'privacy',scalp:'scalp',cookies:'cookies'}
    : { 'obo-mne':'despre',uslugi:'servicii',rezultaty:'rezultate',otzyvy:'recenzii',produkty:'recomandari',obuchenie:'cursuri',stati:'articole',kontakty:'contact',privacy:'confidentialitate',scalp:'scalp',cookies:'cookies' }
  const first = parts[1] ?? ''
  const translated = source === locale ? first : (slugs[first] ?? first)
  return '/' + [locale, translated, ...parts.slice(2)].filter(Boolean).join('/')
}

export function SEO({ title, description, locale }: Props) {
  const location = useLocation()
  useEffect(() => {
    document.title = title
    document.documentElement.lang = locale
    setMeta('description', description)
    setMeta('og:type', 'website', true)
    setMeta('og:site_name', 'Stela Butnari', true)
    setMeta('og:title', title, true)
    setMeta('og:description', description, true)
    setMeta('twitter:card', 'summary_large_image')
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = window.location.origin + location.pathname
    for (const lang of ['ro', 'ru'] as const) {
      const rel = `alternate[ hreflang="${lang}"]`
      let alternate = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`)
      if (!alternate) {
        alternate = document.createElement('link')
        alternate.rel = 'alternate'
        alternate.hreflang = lang
        document.head.appendChild(alternate)
      }
      alternate.href = window.location.origin + localePath(location.pathname, lang)
      void rel
    }
    let xDefault = document.querySelector<HTMLLinkElement>('link[rel="alternate"][hreflang="x-default"]')
    if (!xDefault) {
      xDefault = document.createElement('link')
      xDefault.rel = 'alternate'
      xDefault.hreflang = 'x-default'
      document.head.appendChild(xDefault)
    }
    xDefault.href = window.location.origin + localePath(location.pathname, 'ro')
  }, [title, description, locale, location.pathname])
  return null
}
