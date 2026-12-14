import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css';

// Same pairing as the family trip page: Syne for display, Inter for text.
const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-syne',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// https://vercel.com/docs/projects/environment-variables/system-environment-variables#vercel
const isVercelRuntime = process.env.VERCEL === '1';

export const metadata: Metadata = {
  title: 'Matthew Carr — Staff Backend Engineer',
  description:
    'Matthew Carr is a Staff Backend Engineer who puts good engineering principles into agentic systems — currently travelling full-time for a year and taking life in the slow lane.',
  keywords: [
    'Matthew Carr',
    'Staff Backend Engineer',
    'Backend Engineer',
    'Agentic systems',
    'Engineering principles',
    'Java',
    'Spring Boot',
    'Kubernetes',
    'AWS',
    'GCP',
    'Benifex',
    'Career break',
    'Travel',
  ],
  openGraph: {
    title: 'Matthew Carr — Staff Backend Engineer',
    description:
      'Engineering principles, agentic systems, and a year off travelling in the slow lane.',
    type: 'profile',
    images: ['https://avatars.githubusercontent.com/u/76042279?v=4'],
  },
  twitter: {
    card: 'summary',
    title: 'Matthew Carr — Staff Backend Engineer',
    description:
      'Engineering principles, agentic systems, and a year off travelling in the slow lane.',
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Matthew Carr',
  jobTitle: 'Staff Backend Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'Benifex',
    url: 'https://benifex.com',
  },
  image: 'https://avatars.githubusercontent.com/u/76042279?v=4',
  sameAs: [
    'https://github.com/matthew-a-carr',
    'https://www.linkedin.com/in/matthew-carr-17012284',
  ],
  knowsAbout: [
    'Java',
    'Spring Boot',
    'Kotlin',
    'Kubernetes',
    'AWS',
    'GCP',
    'PostgreSQL',
    'Terraform',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from constants above
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        {isVercelRuntime ? <Analytics /> : null}
        {isVercelRuntime ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
