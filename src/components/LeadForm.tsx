import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { siteConfig, type Locale } from '../config/site'
import { ui } from '../data/content'

export function LeadForm({ locale, kind = 'booking' }: { locale: Locale; kind?: 'booking' | 'course' }) {
  const t = ui[locale]
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const formData = new FormData(form)
    const values = Object.fromEntries(formData.entries())
    values.hairHistory = formData.getAll('hairHistory').join(', ')
    values.hairConditionOther = String(formData.get('hairConditionOther') || '')
    const endpoint = kind === 'course' ? siteConfig.courseEndpoint : siteConfig.bookingEndpoint
    setSubmitting(true)
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...values, locale, kind }) })
        if (!response.ok) throw new Error('Request failed')
        setNotice(locale === 'ro' ? 'Solicitarea a fost transmisă. Îți mulțumim!' : 'Заявка отправлена. Спасибо!')
        form.reset()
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
      <fieldset className="hair-history-field">
        <legend>{t.hairCondition}</legend>
        <p>{locale === 'ro' ? 'Bifează toate variantele care se potrivesc:' : 'Отметьте все подходящие варианты:'}</p>
        {(locale === 'ro' ? [
          ['coloring','Păr vopsit'],['bleaching','Păr decolorat / șuvițe'],['keratin','Keratina / nanoplastie'],['botox','Botox pentru păr'],['other-procedures','Alte proceduri chimice'],['reconstruction','Tratamente de reconstrucție'],['dryness','Uscăciune'],['breakage','Fragilitate / rupere'],['split-ends','Vârfuri despicate'],['hair-loss','Cădere accentuată'],['scalp-sensitivity','Sensibilitate a scalpului'],['none','Fără proceduri chimice anterioare']
        ] : [
          ['coloring','Окрашенные волосы'],['bleaching','Осветление / мелирование'],['keratin','Кератин / нанопластика'],['botox','Ботокс для волос'],['other-procedures','Другие химические процедуры'],['reconstruction','Восстанавливающие процедуры'],['dryness','Сухость'],['breakage','Ломкость волос'],['split-ends','Секущиеся кончики'],['hair-loss','Выраженное выпадение'],['scalp-sensitivity','Чувствительная кожа головы'],['none','Ранее не было химических процедур']
        ]).map(([value, label]) => <label className="hair-history-option" key={value}><input type="checkbox" name="hairHistory" value={label}/><span>{label}</span></label>)}
        <label>{locale === 'ro' ? 'Alte detalii (opțional)' : 'Дополнительные сведения (необязательно)'}<textarea name="hairConditionOther" rows={2}/></label>
      </fieldset>
    </>}
    <label>{t.message}<textarea name="message" rows={3}/></label>
    <label className="consent-label"><input type="checkbox" name="consent" required/><span>{t.consent}</span></label>
    <button className="button button-dark submit-button" type="submit" disabled={submitting}>{submitting ? '…' : t.submit}<ArrowRight size={16}/></button>
    {notice && <p className="form-message" role="status" aria-live="polite">{notice}</p>}
    <small className="form-note">{t.consultationOnly}</small>
  </form>
}
