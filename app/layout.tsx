import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  weight: '700',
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
  // Keep the site out of search results (next.config.ts sends the same as a
  // header). Don't block crawling in robots.txt: a crawler that can't fetch the
  // page never sees noindex, and the URL can stay listed.
  robots: { index: false, follow: false },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        {isVercelRuntime ? <Analytics /> : null}
        {isVercelRuntime ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
