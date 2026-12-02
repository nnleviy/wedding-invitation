import './styles/globals.css'
import settings from './config/settings'
import { Inter, Playfair_Display, Dancing_Script } from 'next/font/google'

// Configure fonts with Next.js font optimization
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dancing = Dancing_Script({ 
  subsets: ['latin'],
  variable: '--font-dancing',
  display: 'swap',
})

// Use environment variable if available, otherwise use a default
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ceremony-nextjs.vercel.app'

// Safely create URL object for metadataBase
let metadataBaseUrl;
try {
  metadataBaseUrl = new URL(siteUrl);
} catch (error) {
  // Fallback to a valid URL if the siteUrl is invalid
  console.warn('Invalid NEXT_PUBLIC_SITE_URL, using fallback URL');
  metadataBaseUrl = new URL('https://ceremony-nextjs.vercel.app');
}

export const metadata = {
  title: 'Церемония Дарьи и Егора | 22 февраля 2027',
  description: 'Приглашаем вас разделить с нами самый важный день в нашей жизни. Наша церемония состоится 22 февраля 2027 года.',
  openGraph: {
    title: 'Церемония Дарьи и Егора',
    description: 'Приглашаем вас на нашу церемонию! Ждем вас 22 февраля 2027 года.',
    url: 'https://egoranddaria.layero.app', // Исправлена буква о (латиница)
    siteName: 'Церемония Дарьи и Егора',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Приглашение на церемонию',
      },
    ],
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Церемония Дарьи и Егора',
    description: 'Приглашаем вас на нашу церемонию!',
    images: ['/og-image.jpg'],
  },
  
  // Additional metadata
  metadataBase: metadataBaseUrl,
  alternates: {
    canonical: '/',
  },
  
  // Robots and indexing
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Verification (add your verification codes if needed)
  verification: {
    google: '',
    yandex: '',
    yahoo: '',
  },
  
  // Icons
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  
  // Manifest for PWA
  manifest: '/manifest.json',
  
  // Format detection
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
}

// Separate viewport export as required by Next.js 14+
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: settings.theme.colors.primary,
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable} ${dancing.variable}`}>
      <head>
        <title>{`${settings.couple.bride.name} & ${settings.couple.groom.name} | Церемония - ${settings.wedding.displayDate}`}</title>
        
        {/* Open Graph meta tags for better WhatsApp/social media support */}
        <meta property="og:title" content={`${settings.couple.bride.name} & ${settings.couple.groom.name} — Церемония`} />
        <meta property="og:description" content={`Приглашаем вас на нашу церемонию ${settings.wedding.displayDate}`} />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card meta tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${settings.couple.bride.name} & ${settings.couple.groom.name} — ${settings.wedding.displayDate}`} />
        <meta name="twitter:description" content={`Приглашаем вас на нашу церемонию в ${settings.venue.name}`} />
        <meta name="twitter:image" content="/og-image.jpg" />
        
        {/* Additional structured data for rich snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Event',
              name: `Церемония ${settings.couple.bride.name} & ${settings.couple.groom.name}`,
              description: `Церемония ${settings.couple.bride.name} и ${settings.couple.groom.name}`,
              startDate: `${settings.wedding.date}T${settings.wedding.ceremony.time}:00`,
              endDate: `${settings.wedding.date}T17:10:00`,
              eventStatus: 'https://schema.org/EventScheduled',
              location: {
                '@type': 'Place',
                name: settings.venue.name,
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: settings.venue.address.street,
                  addressLocality: settings.venue.address.city,
                  postalCode: settings.venue.address.postalCode,
                  addressCountry: settings.venue.address.country,
                },
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude: settings.venue.coordinates.lat,
                  longitude: settings.venue.coordinates.lng,
                },
              },
              image: `${siteUrl}/thumbnail.png`,
              url: siteUrl,
              organizer: {
                '@type': 'Person',
                name: `${settings.couple.bride.name} & ${settings.couple.groom.name}`,
                url: siteUrl,
              },
              isAccessibleForFree: true,
              maximumAttendeeCapacity: 200,
              eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}