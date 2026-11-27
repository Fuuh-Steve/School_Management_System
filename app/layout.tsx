import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SchoolProvider } from '@/lib/school-store';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Group 10 Academy — Institutional School Management Portal',
  description:
    'Unified institutional school management platform with dedicated secure portals for students, lecturers, and school administrators.',
  openGraph: {
    title: 'Group 10 Academy — Institutional School Management Portal',
    description:
      'Unified institutional school management platform with dedicated secure portals for students, lecturers, and school administrators.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Group 10 Academy — Institutional School Management Portal',
    description:
      'Unified institutional school management platform with dedicated secure portals for students, lecturers, and school administrators.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-surface text-ink antialiased">
        <SchoolProvider>{children}</SchoolProvider>
      </body>
    </html>
  );
}
