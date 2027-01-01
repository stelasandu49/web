import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { siteConfig, type Locale } from '../config/site'
import { ui } from '../data/content'

export function LeadForm({ locale, kind = 'booking' }: { locale: Locale; kind?: 'booking' | 'course' }) {
  const t = ui[locale]
  const [notice, setNotice] = useState('')
  const [noticeType, setNoticeType] = useState<'success' | 'error' | 'info'>('info')
  const [submitting, setSubmitting] = useState(false)
  const [hairHistory, setHairHistory] = useState<string[]>([])
  const isRo = locale === 'ro'
  const has = (key: string) => hairHistory.includes(key)
  const timeOptions = isRo ? ['1–3 luni în urmă', '3–6 luni în urmă', '6–12 luni în urmă'] : ['1–3 месяца назад', '3–6 месяцев назад', '6–12 месяцев назад']
  function timeField(name: string, label: string) {
    return <label>{label}<select name={name} defaultValue="" required><option value="">{isRo ? 'Selectează...' : 'Выберите...'}</option>{timeOptions.map(option => <option key={option} value={option}>{option}</option>)}</select></label>
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    setNoticeType('info')
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const formData = new FormData(form)
    const values = Object.fromEntries(formData.entries())
    const selectedHairHistory = historyOptions.filter(([value]) => hairHistory.includes(value)).map(([, label]) => label).join(', ')
    values.interest = interestOptions.find(([value]) => value === values.interest)?.[1] ?? values.interest
    values.hairHistory = selectedHairHistory
    values.hair_history = selectedHairHistory
    values.hairCondition = selectedHairHistory
    values.hair_condition = selectedHairHistory
    const endpoint = kind === 'course' ? siteConfig.courseEndpoint : siteConfig.bookingEndpoint
    setSubmitting(true)
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...values, locale, kind }) })
        if (!response.ok) throw new Error('Request failed')
        setNotice(isRo ? 'Solicitarea a fost transmisă. Îți mulțumim!' : 'Заявка отправлена. Спасибо!')
        setNoticeType('success')
        form.reset()
        setHairHistory([])
      } else if (siteConfig.emailjsServiceId && siteConfig.emailjsTemplateId && siteConfig.emailjsPublicKey) {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: siteConfig.emailjsServiceId, template_id: siteConfig.emailjsTemplateId, user_id: siteConfig.emailjsPublicKey, template_params: { ...values, to_email: siteConfig.email, reply_to: values.email || siteConfig.email } }) })
        if (!response.ok) { const details = await response.text(); throw new Error(details || `EmailJS error (${response.status})`) }
        if (siteConfig.emailjsAutoReplyTemplateId) {
          const replyResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: siteConfig.emailjsServiceId, template_id: siteConfig.emailjsAutoReplyTemplateId, user_id: siteConfig.emailjsPublicKey, template_params: { to_email: values.email, reply_to: siteConfig.email, name: values.name } }) })
          if (!replyResponse.ok) { const details = await replyResponse.text(); throw new Error(`Solicitarea a fost trimisă, dar confirmarea către clientă nu a putut fi expediată: ${details || replyResponse.status}`) }
        }
        setNotice(isRo ? 'Solicitarea a fost trimisă cu succes. Îți mulțumim!' : 'Заявка успешно отправлена. Спасибо!')
        setNoticeType('success')
        form.reset()
        setHairHistory([])
      } else { setNotice(t.formPending); setNoticeType('info') }
    } catch (error) {
      const details = error instanceof Error ? error.message : String(error)
      console.error('EmailJS submission failed:', details)
      setNotice(isRo ? `Trimiterea nu a reușit: ${details}` : `Не удалось отправить: ${details}`)
      setNoticeType('error')
    } finally { setSubmitting(false) }
  }
  const interestOptions = isRo ? [
    ['hair-service', 'Procedură pentru păr'], ['scalp', 'Scalp / tricoscopie'], ['course', 'Curs profesional'],
  ] : [
    ['hair-service', 'Процедура для волос'], ['scalp', 'Кожа головы / трихоскопия'], ['course', 'Профессиональный курс'],
  ]
  const historyOptions = isRo ? [
    ['coloring', 'Păr vopsit'], ['bleaching', 'Păr decolorat'], ['chemical', 'Păr cu alte proceduri chimice'],
    ['natural', 'Păr natural'], ['dry-porous', 'Păr uscat / poros'], ['fragile', 'Păr fragil / deteriorat'], ['scalp', 'Probleme ale scalpului'],
  ] : [
    ['coloring', 'Окрашенные волосы'], ['bleaching', 'Осветлённые волосы'], ['chemical', 'Волосы после других химических процедур'],
    ['natural', 'Натуральные волосы'], ['dry-porous', 'Сухие / пористые волосы'], ['fragile', 'Ломкие / повреждённые волосы'], ['scalp', 'Проблемы кожи головы'],
  ]
  return <form className="contact-form" onSubmit={submit}>
    <label>{t.name}<input name="name" autoComplete="name" required minLength={2}/></label>
    <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" required minLength={7}/></label>
    <label>{t.email}<input name="email" type="email" autoComplete="email" required/></label>
    <label>{t.interest}<select name="interest" required defaultValue=""><option value="" disabled>—</option>{interestOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    {kind === 'booking' && <>
      <label>{isRo ? 'Data preferată (solicitare, nu confirmare)' : 'Предпочтительная дата (запрос, не подтверждение)'}<input name="preferredDate" type="date" min={new Date().toISOString().slice(0,10)}/></label>
      <label>{t.hairLength}<select name="hairLength" defaultValue=""><option value="">—</option>{(isRo ? ['Scurt','Mediu','Lung','Foarte lung'] : ['Короткие','Средние','Длинные','Очень длинные']).map(v=><option key={v}>{v}</option>)}</select></label>
      <div className="hair-history-field">
        <label>{t.hairCondition}</label>
        <details className="history-dropdown">
          <summary>{hairHistory.length ? (isRo ? `Selectate: ${hairHistory.length}` : `Выбрано: ${hairHistory.length}`) : (isRo ? 'Selectează...' : 'Выберите...')}</summary>
          <div className="history-dropdown-options">
            {historyOptions.map(([value, label]) => <label className="history-option" key={value}>
              <input type="checkbox" checked={has(value)} onChange={event => setHairHistory(current => event.target.checked ? [...current, value] : current.filter(item => item !== value))}/>
              <span>{label}</span>
            </label>)}
          </div>
        </details>
      </div>
      {has('coloring') && timeField('lastColoring', isRo ? 'Cu cât timp în urmă a fost vopsit părul?' : 'Как давно волосы были окрашены?')}
      {has('bleaching') && timeField('lastBleaching', isRo ? 'Cu cât timp în urmă a fost decolorat părul?' : 'Как давно волосы были осветлены?')}
      {has('chemical') && timeField('lastChemicalProcedure', isRo ? 'Cu cât timp în urmă au fost efectuate procedurile chimice?' : 'Как давно проводились химические процедуры?')}
    </>}
    <label>{t.message}<textarea name="message" rows={3}/></label>
    <label className="consent-label"><input type="checkbox" name="consent" required/><span>{t.consent}</span></label>
    <button className="button button-dark submit-button" type="submit" disabled={submitting}>{submitting ? '…' : t.submit}<ArrowRight size={16}/></button>
    {notice && <p className={`form-message ${noticeType}`} role="status" aria-live="polite">{notice}</p>}
    <small className="form-note">{t.consultationOnly}</small>
  </form>
}
