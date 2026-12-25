import type { Metadata, Viewport } from 'next'

import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'
import { GeistSans } from 'geist/font/sans'

import { ThemeProvider } from '@/components/theme-provider'

import { EDITION } from '@/lib/edition'
import { cn } from '@/lib/utils'

import '@/styles/globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.VERCEL_URL}`),
  applicationName: `Senchabot ${EDITION}`,
  title: {
    default: `Senchabot ${EDITION}: Open-Source Twitch and Discord Bot`,
    template: `%s - Senchabot ${EDITION}`,
  },
  description:
    'The open-source community version of Senchabot: a Twitch bot, a Discord bot and a dashboard you host yourself. The cloud version is at senchabot.com.',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon-16x16.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

interface Props {
  children: React.ReactNode
}

export default function Layout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-full scroll-smooth font-sans antialiased',
          GeistSans.variable,
        )}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <GoogleAnalytics gaId="G-0N948SR48C" />
        <GoogleTagManager gtmId="G-0N948SR48C" />
      </body>
    </html>
  )
}
