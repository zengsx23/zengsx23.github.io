'use client';

import Image from 'next/image';
import { getMessages } from '@/lib/i18n/messages';

interface FooterProps {
  lastUpdated?: string;
  locale: string;
  siteUrl: string;
}

export default function Footer({ lastUpdated, locale, siteUrl }: FooterProps) {
  const messages = getMessages(locale);

  const resolvedLastUpdated =
    lastUpdated ||
    new Date().toLocaleDateString(locale || 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <footer className="border-t border-neutral-200/50 bg-neutral-50/50 dark:bg-neutral-900/50 dark:border-neutral-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <a href="/website-qr.png" aria-label={messages.footer.viewQrCode}>
              <Image
                src="/website-qr.png"
                alt={messages.footer.scanToVisit}
                width={123}
                height={123}
                className="max-w-none"
              />
            </a>
            <div className="min-w-0 text-sm text-neutral-600">
              <p className="font-medium text-primary">{messages.footer.scanToVisit}</p>
              <a href={siteUrl} className="break-all hover:underline">{new URL(siteUrl).hostname}</a>
              <a href="/website-qr.png" download="zengsx23-website-qr.png"
                className="mt-1 block w-fit py-2 text-xs underline underline-offset-4">
                {messages.footer.downloadQrCode}
              </a>
            </div>
          </div>
          <p className="text-xs text-neutral-500">
            {messages.footer.lastUpdated}: {resolvedLastUpdated}
          </p>
        </div>
      </div>
    </footer>
  );
}
