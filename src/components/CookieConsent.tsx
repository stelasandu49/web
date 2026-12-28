import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Locale } from '../config/site'
import { localizedPath, siteConfig } from '../config/site'

export function CookieConsent({ locale }: { locale: Locale }) {
  const [choice, setChoice] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const saved = window.localStorage.getItem('stela-cookie-choice')
    setChoice(saved)
    setVisible(!saved)
  }, [])
  function save(value: 'essential' | 'all') {
    window.localStorage.setItem('stela-cookie-choice', value)
    setChoice(value)
    setVisible(false)
  }
  useEffect(() => {
    if (choice !== 'all') return
    if (siteConfig.analyticsId && !document.querySelector('[data-stela-analytics]')) {
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${siteConfig.analyticsId}`
      script.dataset.stelaAnalytics = 'true'
      document.head.appendChild(script)
      const inline = document.createElement('script')
      inline.dataset.stelaAnalytics = 'true'
      inline.text = `window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments)}; gtag('js', new Date()); gtag('config', '${siteConfig.analyticsId}', { anonymize_ip: true });`
      document.head.appendChild(inline)
    }
    if (siteConfig.metaPixelId && !document.querySelector('[data-stela-pixel]')) {
      const pixel = document.createElement('script')
      pixel.dataset.stelaPixel = 'true'
      pixel.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '${siteConfig.metaPixelId}'); fbq('track', 'PageView');`
      document.head.appendChild(pixel)
    }
  }, [choice])
  if (!visible || choice) return null
  return <aside className="cookie-banner" aria-label={locale === 'ro' ? 'Preferințe cookie' : 'Настройки cookie'}>
    <div><strong>{locale === 'ro' ? 'Confidențialitatea ta contează' : 'Ваша конфиденциальность важна'}</strong><p>{locale === 'ro' ? 'Folosim doar stocarea esențială pentru funcționarea site-ului. Instrumentele opționale de analiză vor fi activate numai după acord.' : 'Мы используем только необходимое хранилище для работы сайта. Дополнительная аналитика включается только с вашего согласия.'} <Link to={localizedPath(locale, 'cookies')}>{locale === 'ro' ? 'Detalii' : 'Подробнее'}</Link></p></div>
    <div className="cookie-actions"><button onClick={() => save('essential')}>{locale === 'ro' ? 'Doar esențiale' : 'Только необходимые'}</button><button className="button button-dark" onClick={() => save('all')}>{locale === 'ro' ? 'Acceptă toate' : 'Принять все'}</button></div>
  </aside>
}
