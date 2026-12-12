import type { Metadata } from 'next';
import { fontVars } from './fonts';
import { NotFoundView } from '@/components/NotFoundView';
import './globals.css';

export const metadata: Metadata = { title: '404 · Paulo Cesar', robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <NotFoundView />
      </body>
    </html>
  );
}
