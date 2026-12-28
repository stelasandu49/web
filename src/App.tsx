import { useState } from 'react'
import {
  ArrowDown, ArrowRight, Check, ChevronDown, Instagram, Menu, Scissors,
  Sparkles, X,
} from 'lucide-react'

type Language = 'ro' | 'ru'

const copy = {
  ro: {
    nav: ['Despre mine', 'Servicii', 'Rezultate', 'Cursuri', 'Contact'],
    eyebrow: 'Îngrijire capilară • Expertiză • Educație',
    headline: 'Frumusețea părului începe cu înțelegerea lui.',
    intro: 'Proceduri alese în funcție de structura, istoricul și nevoile reale ale părului tău.',
    primary: 'Solicită o programare',
    secondary: 'Descoperă serviciile',
    note: 'Abordare individuală. Tehnică atentă. Rezultate autentice.',
    aboutLabel: 'Despre specialist',
    aboutTitle: 'Părul nu are nevoie de promisiuni. Are nevoie de o abordare corectă.',
    aboutText: 'Sunt Stela, specialist în proceduri capilare. Lucrez cu accent pe structura firului de păr, diagnosticarea nevoilor și alegerea procedurii potrivite — nu pe aplicarea aceleiași soluții tuturor.',
    servicesLabel: 'Servicii',
    servicesTitle: 'O soluție potrivită pentru fiecare tip de păr.',
    servicesIntro: 'Procedura se recomandă după evaluarea părului și discutarea așteptărilor.',
    services: [
      ['Reconstrucție și tratamente', 'Îngrijire pentru părul deshidratat, poros sau deteriorat.'],
      ['Keratină și disciplinare', 'Proceduri de netezire alese în funcție de istoricul și rezistența firului.'],
      ['Îngrijirea scalpului', 'Evaluarea scalpului și recomandări pentru o rutină de îngrijire potrivită.'],
    ],
    resultsLabel: 'Rezultate reale',
    resultsTitle: 'Fiecare lucrare are povestea și particularitățile ei.',
    resultsText: 'Aici vom adăuga fotografii autentice înainte și după, cu acordul clientelor și fără retușarea rezultatului.',
    educationLabel: 'Educație profesională',
    educationTitle: 'Cursuri pentru specialiști care vor să înțeleagă, nu doar să execute.',
    educationText: 'Instruiri axate pe structura firului de păr, analiza capilară, alegerea produselor și tehnica procedurilor.',
    educationCta: 'Solicită detalii despre cursuri',
    contactLabel: 'Programări și întrebări',
    contactTitle: 'Hai să discutăm despre părul tău.',
    contactText: 'Trimite o solicitare. Vom stabili împreună ce evaluare sau procedură este potrivită.',
    name: 'Numele tău',
    phone: 'Telefon / WhatsApp',
    interest: 'Ce te interesează?',
    choose: 'Alege o opțiune',
    client: 'Servicii pentru păr',
    scalp: 'Îngrijirea scalpului',
    course: 'Cursuri profesionale',
    message: 'Mesaj (opțional)',
    send: 'Pregătește solicitarea',
    formNote: 'Formular demonstrativ: conectarea la e-mail sau la un serviciu de programări va fi configurată înainte de lansare.',
    footer: 'Specialist în proceduri capilare și educație profesională.',
    location: 'Ungheni, Republica Moldova',
    menu: 'Deschide meniul',
    close: 'Închide meniul',
    required: 'Completează numele, telefonul și domeniul de interes.',
  },
  ru: {
    nav: ['Обо мне', 'Услуги', 'Результаты', 'Обучение', 'Контакты'],
    eyebrow: 'Уход за волосами • Экспертность • Обучение',
    headline: 'Красота волос начинается с понимания их структуры.',
    intro: 'Процедуры подбираются с учётом структуры, истории и реальных потребностей ваших волос.',
    primary: 'Записаться',
    secondary: 'Посмотреть услуги',
    note: 'Индивидуальный подход. Внимательная техника. Настоящие результаты.',
    aboutLabel: 'О специалисте',
    aboutTitle: 'Волосам нужны не обещания, а правильный профессиональный подход.',
    aboutText: 'Меня зовут Стела, я специалист по уходу и процедурам для волос. В работе уделяю внимание структуре волос, оценке их состояния и выбору подходящей процедуры.',
    servicesLabel: 'Услуги',
    servicesTitle: 'Решение для каждого типа волос.',
    servicesIntro: 'Процедура рекомендуется после оценки волос и обсуждения ваших ожиданий.',
    services: [
      ['Реконструкция и уход', 'Уход за обезвоженными, пористыми и повреждёнными волосами.'],
      ['Кератин и разглаживание', 'Процедуры подбираются с учётом истории и состояния волос.'],
      ['Уход за кожей головы', 'Оценка состояния кожи головы и рекомендации по уходу.'],
    ],
    resultsLabel: 'Реальные результаты',
    resultsTitle: 'У каждой работы своя история и особенности.',
    resultsText: 'Здесь разместим настоящие фотографии до и после, с согласия клиентов и без изменения результата.',
    educationLabel: 'Профессиональное обучение',
    educationTitle: 'Курсы для специалистов, которые хотят понимать, а не просто повторять.',
    educationText: 'Обучение структуре волос, анализу, подбору продуктов и технике процедур.',
    educationCta: 'Узнать о курсах',
    contactLabel: 'Запись и вопросы',
    contactTitle: 'Давайте обсудим ваши волосы.',
    contactText: 'Оставьте заявку, и мы вместе определим подходящий формат консультации или процедуры.',
    name: 'Ваше имя',
    phone: 'Телефон / WhatsApp',
    interest: 'Что вас интересует?',
    choose: 'Выберите вариант',
    client: 'Услуги для волос',
    scalp: 'Уход за кожей головы',
    course: 'Профессиональные курсы',
    message: 'Сообщение (необязательно)',
    send: 'Подготовить заявку',
    formNote: 'Демонстрационная форма: перед запуском подключим отправку на почту или сервис записи.',
    footer: 'Специалист по процедурам для волос и профессиональному обучению.',
    location: 'Унгены, Республика Молдова',
    menu: 'Открыть меню',
    close: 'Закрыть меню',
    required: 'Укажите имя, телефон и сферу интереса.',
  },
}

function App() {
  const [language, setLanguage] = useState<Language>('ro')
  const [menuOpen, setMenuOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const t = copy[language]

  const links = ['about', 'services', 'results', 'education', 'contact']

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const interest = String(data.get('interest') || '')
    const message = String(data.get('message') || '').trim()
    if (!name || !phone || !interest) {
      setFormMessage(t.required)
      return
    }
    const subject = encodeURIComponent('Solicitare Stela Beauty Hair')
    const body = encodeURIComponent(`Nume: ${name}\nTelefon: ${phone}\nInteres: ${interest}\nMesaj: ${message}`)
    window.location.href = `mailto:?subject=${subject}&body=${body}`
    setFormMessage('')
  }

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#top" aria-label="Stela Beauty Hair">
          <span className="brand-mark"><Scissors size={18} strokeWidth={1.5} /></span>
          <span><strong>STELA</strong><small>BEAUTY HAIR</small></span>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
          {t.nav.map((label, index) => (
            <a key={links[index]} href={`#${links[index]}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            <button className={language === 'ro' ? 'active' : ''} onClick={() => setLanguage('ro')}>RO</button>
            <span>/</span>
            <button className={language === 'ru' ? 'active' : ''} onClick={() => setLanguage('ru')}>RU</button>
          </div>
          <a className="header-cta" href="#contact">{t.primary}<ArrowRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.close : t.menu}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span />{t.eyebrow}</p>
            <h1>{t.headline}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">{t.primary}<ArrowRight size={16} /></a>
              <a className="text-link" href="#services">{t.secondary}<ArrowDown size={15} /></a>
            </div>
            <p className="hero-note"><Sparkles size={15} />{t.note}</p>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <img src="/images/hero-stela.svg" alt="Fotografie principală Stela Beauty Hair" />
              <span className="photo-index">01 / STELA BEAUTY HAIR</span>
            </div>
            <div className="hero-stamp"><span>CARE</span><span>WITH</span><strong>EXPERTISE</strong></div>
          </div>
          <div className="hero-bottom"><span>01 — 07</span><span>SCROLL TO DISCOVER</span><span>UNGHENI · MOLDOVA</span></div>
        </section>

        <section className="about section-wrap section-grid" id="about">
          <div className="section-kicker"><span>01</span><span>{t.aboutLabel}</span></div>
          <div className="about-content">
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutText}</p>
            <a className="text-link" href="#contact">{t.primary}<ArrowRight size={15} /></a>
          </div>
          <div className="about-aside"><img src="/images/about-stela.svg" alt="Stela Beauty Hair — despre specialist" /><p>STRUCTURĂ<br />· ANALIZĂ<br />· ÎNGRIJIRE</p></div>
        </section>

        <section className="services section-wrap" id="services">
          <div className="section-heading">
            <div className="section-kicker"><span>02</span><span>{t.servicesLabel}</span></div>
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesIntro}</p>
          </div>
          <div className="service-grid">
            {t.services.map((service, index) => (
              <article className="service-card" key={service[0]}>
                <span className="card-number">0{index + 1}</span>
                <img className="service-image" src={["/images/service-reconstruction.svg", "/images/service-keratin.svg", "/images/service-scalp.svg"][index]} alt={service[0]} />
                <div className="service-icon"><Sparkles size={21} strokeWidth={1.4} /></div>
                <h3>{service[0]}</h3>
                <p>{service[1]}</p>
                <a href="#contact" aria-label={t.primary}><ArrowRight size={19} /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="results section-wrap" id="results">
          <div className="results-heading">
            <div><div className="section-kicker"><span>03</span><span>{t.resultsLabel}</span></div><h2>{t.resultsTitle}</h2></div>
            <p>{t.resultsText}</p>
          </div>
          <div className="results-grid">
            {["/images/result-01.svg", "/images/result-02.svg", "/images/result-03.svg"].map((src, index) => <div className="result-photo" key={src}><img src={src} alt={`Rezultat Stela Beauty Hair ${index + 1}`} /><span className="photo-index">RESULTAT 0{index + 1}</span></div>)}
          </div>
        </section>

        <section className="education section-wrap" id="education">
          <div className="education-mark"><img src="/images/course-stela.svg" alt="Cursuri profesionale Stela Beauty Hair" /></div>
          <div className="education-copy">
            <div className="section-kicker"><span>04</span><span>{t.educationLabel}</span></div>
            <h2>{t.educationTitle}</h2>
            <p>{t.educationText}</p>
            <a className="button button-light" href="#contact">{t.educationCta}<ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="contact section-wrap section-grid" id="contact">
          <div className="contact-copy">
            <div className="section-kicker"><span>05</span><span>{t.contactLabel}</span></div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="contact-location"><span className="location-dot" />{t.location}</div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>{t.name}<input name="name" placeholder={t.name} required /></label>
            <label>{t.phone}<input name="phone" type="tel" placeholder="+373 ..." required /></label>
            <label>{t.interest}
              <select name="interest" defaultValue="" required>
                <option value="" disabled>{t.choose}</option>
                <option>{t.client}</option><option>{t.scalp}</option><option>{t.course}</option>
              </select>
            </label>
            <label>{t.message}<textarea name="message" rows={3} placeholder={t.message} /></label>
            <button className="button button-dark submit-button" type="submit">{t.send}<ArrowRight size={16} /></button>
            {formMessage && <p className="form-message" role="alert">{formMessage}</p>}
            <small className="form-note">{t.formNote}</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark"><Scissors size={18} /></span><span><strong>STELA</strong><small>BEAUTY HAIR</small></span></a>
        <p>{t.footer}</p>
        <div className="footer-meta"><span>{t.location}</span><a href="#top">BACK TO TOP <ChevronDown size={14} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} STELA BEAUTY HAIR</span><span>MADE WITH CARE</span></div>
      </footer>
    </div>
  )
}

export default App