export const siteConfig = {
  brand: 'Stela Butnari',
  descriptor: 'Hair Science & Professional Education',
  defaultLocale: 'ro' as const,
  locales: ['ro', 'ru'] as const,
  city: 'Ungheni',
  country: 'Republica Moldova',
  phoneDisplay: '+37369200644',
  whatsappNumber: '37369200644',
  email: 'stelasandu49@gmail.com',
  emailjsServiceId: 'service_q7fl58t',
  emailjsTemplateId: 'template_uw8vlda',
  emailjsAutoReplyTemplateId: 'template_8uodlrk',
  emailjsPublicKey: '3lPOB5w5Iyf2vKNOC',
  instagramUrl: '',
  streetAddress: 'Strada Ion Creangă 4, Zona Economică, bloc, etajul 4, cabinetul 417, Ungheni, Republica Moldova',
  mapEmbedUrl: '',
  bookingEndpoint: '',
  calendarUrl: '',
  courseEndpoint: '',
  analyticsId: '',
  metaPixelId: '',
  siteUrl: '',
} as const

export type Locale = typeof siteConfig.locales[number]

export function localizedPath(locale: Locale, path = '') {
  const clean = path.replace(/^\/+|\/+$/g, '')
  return clean ? `/${locale}/${clean}` : `/${locale}`
}
