import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Madhu Sudhan | Software Engineer & Full-Stack Developer',
  description: 'Portfolio of Madhu Sudhan, a software engineer in Hyderabad, India. Explore full-stack applications, backend business systems, client websites and professional experience.',
  keywords: ['Madhu Sudhan', 'Software Engineer', 'Full Stack Developer', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Hyderabad'],
  authors: [{ name: 'Madhu Sudhan' }],
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', title: 'Madhu Sudhan | Software Engineer', description: 'Selected engineering work, applications and professional experience.' },
  twitter: { card: 'summary', title: 'Madhu Sudhan | Software Engineer', description: 'Selected engineering work and applications.' },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
