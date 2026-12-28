import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { Locale } from '../config/site'

type Props = { title: string; description: string; locale: Locale }

export function SEO({ title, description, locale }: Props) {
  const location = useLocation()
  useEffect(() => {
    document.title = title
    document.documentElement.lang = locale
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = description
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = window.location.origin + location.pathname
  }, [title, description, locale, location.pathname])
  return null
}
