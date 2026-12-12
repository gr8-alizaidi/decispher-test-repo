import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Instant multiplayer mini-games', template: '%s | PlayHub' },
  description: 'Free browser mini-games for friends. No download, no sign-up.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="mx-auto max-w-3xl px-4 py-4">
          <Link href="/" className="text-accent text-2xl font-black">
            PlayHub
          </Link>
        </header>
        <main className="mx-auto max-w-3xl px-4 pb-12">{children}</main>
      </body>
    </html>
  );
}
