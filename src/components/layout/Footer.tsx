'use client';

import Image from 'next/image';
import { getMessages } from '@/lib/i18n/messages';

interface FooterProps {
  lastUpdated?: string;
  locale: string;
}

export default function Footer({ lastUpdated, locale }: FooterProps) {
  const messages = getMessages(locale);

  const resolvedLastUpdated =
    lastUpdated ||
    new Date().toLocaleDateString(locale || 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <footer className="border-t border-neutral-200/50 bg-neutral-50/50 dark:bg-neutral-900/50 dark:border-neutral-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <a
            href="/website-qr.png"
            download="zengsx23-website-qr.png"
            className="group flex w-fit items-center gap-3 rounded-xl border border-neutral-200/70 bg-background/70 p-2 pr-4 transition hover:border-accent/60 hover:shadow-sm dark:border-neutral-700/70"
            aria-label={messages.footer.downloadQrCode}
          >
            <Image
              src="/website-qr.png"
              alt={messages.footer.scanToVisit}
              width={64}
              height={64}
              className="h-16 w-16 rounded-lg"
            />
            <span className="text-xs font-medium text-neutral-600 transition-colors group-hover:text-accent dark:text-neutral-400">
              {messages.footer.scanToVisit}
            </span>
          </a>
          <p className="text-xs text-neutral-500">
            {messages.footer.lastUpdated}: {resolvedLastUpdated}
          </p>
          <p className="text-xs text-neutral-500 flex items-center">
            <a href="https://github.com/xyjoey/PRISM" target="_blank" rel="noopener noreferrer">
              {messages.footer.builtWithPrism}
            </a>
            <span className="ml-2">🚀</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
