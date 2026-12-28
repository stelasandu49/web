import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { siteConfig, type Locale } from './config/site'
import { SiteLayout } from './components/SiteLayout'
import { CookieConsent } from './components/CookieConsent'
import { ArticlesPage, AboutPage, ContactPage, CoursesPage, HomePage, NotFoundPage, PrivacyPage, ResultsPage, ScalpPage, ServiceDetailPage, ServicesPage, ArticlePage, CookiesPage, ReviewsPage, ProductsPage } from './pages/Pages'
import './styles.css'

function LocaleShell() {
  const { locale: rawLocale } = useParams()
  const locale: Locale = rawLocale === 'ru' ? 'ru' : 'ro'
  return <><SiteLayout locale={locale}/><CookieConsent locale={locale}/></>
}

function LocalizedRoutes({ locale }: { locale: Locale }) {
  const ro = locale === 'ro'
  const slugs = ro
    ? { about:'despre', services:'servicii', results:'rezultate', reviews:'recenzii', products:'recomandari', courses:'cursuri', articles:'articole', contact:'contact', privacy:'confidentialitate' }
    : { about:'obo-mne', services:'uslugi', results:'rezultaty', reviews:'otzyvy', products:'produkty', courses:'obuchenie', articles:'stati', contact:'kontakty', privacy:'privacy' }
  return <Route path={`/${locale}`} element={<LocaleShell/>}>
    <Route index element={<HomePage locale={locale}/>}/>
    <Route path={slugs.about} element={<AboutPage locale={locale}/>}/>
    <Route path={slugs.services} element={<ServicesPage locale={locale}/>}/>
    <Route path={`${slugs.services}/:slug`} element={<ServiceDetailPage locale={locale}/>}/>
    <Route path="scalp" element={<ScalpPage locale={locale}/>}/>
    <Route path={slugs.results} element={<ResultsPage locale={locale}/>}/>
    <Route path={slugs.reviews} element={<ReviewsPage locale={locale}/>}/>
    <Route path={slugs.products} element={<ProductsPage locale={locale}/>}/>
    <Route path={slugs.courses} element={<CoursesPage locale={locale}/>}/>
    <Route path={slugs.articles} element={<ArticlesPage locale={locale}/>}/>
    <Route path={`${slugs.articles}/:slug`} element={<ArticlePage locale={locale}/>}/>
    <Route path={slugs.contact} element={<ContactPage locale={locale}/>}/>
    <Route path={slugs.privacy} element={<PrivacyPage locale={locale}/>}/>
    <Route path="cookies" element={<CookiesPage locale={locale}/>}/>
    <Route path="*" element={<NotFoundPage locale={locale}/>}/>
  </Route>
}

function AppRoutes() {
  return <Routes>
    <Route path="/" element={<Navigate to={`/${siteConfig.defaultLocale}`} replace/>}/>
    {LocalizedRoutes({locale:'ro'})}
    {LocalizedRoutes({locale:'ru'})}
    <Route path="*" element={<Navigate to="/ro" replace/>}/>
  </Routes>
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><AppRoutes/></BrowserRouter>
}
