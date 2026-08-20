import type { Metadata } from 'next';
import './globals.css';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Kaustubh Divekar | Software Engineer & Data Analyst Portfolio',
  description: 'Portfolio of Kaustubh Divekar - Computer Science & Engineering student specializing in Software Engineering, AI Systems (RAG, LLMs), and Data Analytics.',
  keywords: ['Kaustubh Divekar', 'Software Engineer', 'Data Analyst', 'RAG Pipelines', 'Python', 'FastAPI', 'Streamlit', 'ChromaDB', 'Portfolio'],
  authors: [{ name: 'Kaustubh Divekar' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#070a12] text-slate-100 antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
