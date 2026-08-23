import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Signal Forge — Content Intelligence & Repurposing Engine',
  description:
    'Autonomous trend intelligence, vector RAG fact-checking, multi-platform publishing, and automated social distribution powered by Swytchcode.',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
