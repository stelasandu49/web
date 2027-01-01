import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { siteConfig, type Locale } from '../config/site'
import { ui } from '../data/content'

export function LeadForm({ locale, kind = 'booking' }: { locale: Locale; kind?: 'booking' | 'course' }) {
  const t = ui[locale]
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [hairHistory, setHairHistory] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const formData = new FormData(form)
    const values = Object.fromEntries(formData.entries())
    values.hairHistory = String(formData.get('hairHistory') || '')
    const endpoint = kind === 'course' ? siteConfig.courseEndpoint : siteConfig.bookingEndpoint
    setSubmitting(true)
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...values, locale, kind }) })
        if (!response.ok) throw new Error('Request failed')
        setNotice(locale === 'ro' ? 'Solicitarea a fost transmisă. Îți mulțumim!' : 'Заявка отправлена. Спасибо!')
        form.reset()
        setHairHistory('')
      } else if (siteConfig.emailjsServiceId && siteConfig.emailjsTemplateId && siteConfig.emailjsPublicKey) {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: siteConfig.emailjsServiceId,
            template_id: siteConfig.emailjsTemplateId,
            user_id: siteConfig.emailjsPublicKey,
            template_params: {
              ...values,
              to_email: siteConfig.email,
              reply_to: values.email || siteConfig.email,
              kind,
              locale,
            },
          }),
        })
        if (!response.ok) {
          const details = await response.text()
          throw new Error(details || `EmailJS error (${response.status})`)
        }
        setNotice(locale === 'ro' ? 'Solicitarea a fost trimisă cu succes. Îți mulțumim!' : 'Заявка успешно отправлена. Спасибо!')
        form.reset()
      } else {
        setNotice(t.formPending)
      }
    } catch (error) {
      const details = error instanceof Error ? error.message : String(error)
      console.error('EmailJS submission failed:', details)
      setNotice(locale === 'ro' ? `Trimiterea nu a reușit: ${details}` : `Не удалось отправить: ${details}`)
    } finally {
      setSubmitting(false)
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>{t.name}<input name="name" autoComplete="name" required minLength={2}/></label>
    <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" required minLength={7}/></label>
    <label>{t.email}<input name="email" type="email" autoComplete="email"/></label>
    <label>{t.interest}<select name="interest" required defaultValue=""><option value="" disabled>—</option><option value="hair-service">{locale === 'ro' ? 'Procedură pentru păr' : 'Процедура для волос'}</option><option value="scalp">{locale === 'ro' ? 'Scalp / tricoscopie' : 'Кожа головы / трихоскопия'}</option><option value="course">{locale === 'ro' ? 'Curs profesional' : 'Профессиональный курс'}</option></select></label>
    {kind === 'booking' && <>
      <label>{locale === 'ro' ? 'Data preferată (solicitare, nu confirmare)' : 'Предпочтительная дата (запрос, не подтверждение)'}<input name="preferredDate" type="date" min={new Date().toISOString().slice(0,10)}/></label>
      <label>{t.hairLength}<select name="hairLength" defaultValue=""><option value="">—</option>{(locale === 'ro' ? ['Scurt','Mediu','Lung','Foarte lung'] : ['Короткие','Средние','Длинные','Очень длинные']).map(v=><option key={v}>{v}</option>)}</select></label>
      <label className="hair-history-field">{t.hairCondition}
        <select name="hairHistory" value={hairHistory} onChange={event => setHairHistory(event.target.value)}>
          <option value="">{locale === 'ro' ? 'Selectează...' : 'Выберите...'}</option>
          {(locale === 'ro' ? [
            ['coloring','Păr vopsit'],
            ['bleaching','Păr decolorat'],
            ['natural','Păr natural, fără proceduri chimice'],
            ['dry-porous','Păr uscat / poros'],
            ['fragile','Păr fragil / deteriorat'],
            ['scalp','Probleme ale scalpului']
          ] : [
            ['coloring','Окрашенные волосы'],
            ['bleaching','Осветлённые волосы'],
            ['natural','Натуральные волосы, без химических процедур'],
            ['dry-porous','Сухие / пористые волосы'],
            ['fragile','Ломкие / повреждённые волосы'],
            ['scalp','Проблемы кожи головы']
          ]).map(([value, label]) => <option key={value} value={label}>{label}</option>)}
        </select>
      </label>
      {(hairHistory === (locale === 'ro' ? 'Păr vopsit' : 'Окрашенные волосы') || hairHistory === (locale === 'ro' ? 'Păr decolorat' : 'Осветлённые волосы')) && <label>
        {locale === 'ro' ? 'Când a fost ultima vopsire / decolorare?' : 'Когда вы последний раз окрашивали / осветляли волосы?'}
        <select name="lastColoring" defaultValue="" required>
          <option value="">{locale === 'ro' ? 'Selectează...' : 'Выберите...'}</option>
          {(locale === 'ro' ? ['În ultima lună','1–3 luni în urmă','3–6 luni în urmă','6–12 luni în urmă','Peste un an'] : ['В течение последнего месяца','1–3 месяца назад','3–6 месяцев назад','6–12 месяцев назад','Более года назад']).map(option => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>}
    </>}
    <label>{t.message}<textarea name="message" rows={3}/></label>
    <label className="consent-label"><input type="checkbox" name="consent" required/><span>{t.consent}</span></label>
    <button className="button button-dark submit-button" type="submit" disabled={submitting}>{submitting ? '…' : t.submit}<ArrowRight size={16}/></button>
    {notice && <p className="form-message" role="status" aria-live="polite">{notice}</p>}
    <small className="form-note">{t.consultationOnly}</small>
  </form>
}
