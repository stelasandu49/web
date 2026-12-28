export const siteConfig = {
  brand: 'Stela Butnari',
  descriptor: 'Hair Science & Professional Education',
  defaultLocale: 'ro' as const,
  locales: ['ro', 'ru'] as const,
  city: 'Ungheni',
  country: 'Republica Moldova',
  // Complete these owner-controlled details before enabling live contact integrations.
  phoneDisplay: '',
  whatsappNumber: '',
  email: '',
  instagramUrl: '',
  streetAddress: '',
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
