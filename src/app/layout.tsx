import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '../context/ThemeContext';
import { Analytics } from '@vercel/analytics/next';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'KD.dev | Kaustubh Divekar — Software Engineer, Data Analyst & Builder',
  description:
    'KD.dev — Tactical portfolio, digital products storefront, and open-source hub of Kaustubh Divekar. Specializing in Data Analytics, AI/RAG Systems, and Software Engineering.',
  keywords: [
    'KD.dev',
    'Kaustubh Divekar',
    'Software Engineer',
    'Data Analyst',
    'Open Source',
    'Developer Products',
    'RAG Pipelines',
    'Python',
    'FastAPI',
    'Power BI',
  ],
  authors: [{ name: 'Kaustubh Divekar' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" data-phosphor="green" data-scanlines="on">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-emerald-500 selection:text-black">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
