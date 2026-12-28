import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Locale } from '../config/site'
import { localizedPath } from '../config/site'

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
  if (!visible || choice) return null
  return <aside className="cookie-banner" aria-label={locale === 'ro' ? 'Preferințe cookie' : 'Настройки cookie'}>
    <div><strong>{locale === 'ro' ? 'Confidențialitatea ta contează' : 'Ваша конфиденциальность важна'}</strong><p>{locale === 'ro' ? 'Folosim doar stocarea esențială pentru funcționarea site-ului. Instrumentele opționale de analiză vor fi activate numai după acord.' : 'Мы используем только необходимое хранилище для работы сайта. Дополнительная аналитика включается только с вашего согласия.'} <Link to={localizedPath(locale, 'cookies')}>{locale === 'ro' ? 'Detalii' : 'Подробнее'}</Link></p></div>
    <div className="cookie-actions"><button onClick={() => save('essential')}>{locale === 'ro' ? 'Doar esențiale' : 'Только необходимые'}</button><button className="button button-dark" onClick={() => save('all')}>{locale === 'ro' ? 'Acceptă toate' : 'Принять все'}</button></div>
  </aside>
}
