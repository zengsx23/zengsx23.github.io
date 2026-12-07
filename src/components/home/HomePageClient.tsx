'use client';

import Navigation from '@/components/layout/Navigation';
import LanguageToggle from '@/components/ui/LanguageToggle';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import type { I18nRuntimeConfig } from '@/types/i18n';
import About from '@/components/home/About';
import News, { type NewsItem } from '@/components/home/News';
import Profile from '@/components/home/Profile';
import CardPage from '@/components/pages/CardPage';
import TextPage from '@/components/pages/TextPage';
import type { SiteConfig } from '@/lib/config';
import type { CardPageConfig, TextPageConfig } from '@/types/page';

interface SectionConfig {
  id: string;
  type: 'markdown' | 'list';
  title?: string;
  content?: string;
  items?: NewsItem[];
}

type PageData =
  | { type: 'about'; id: string; sections: SectionConfig[] }
  | { type: 'text'; id: string; config: TextPageConfig; content: string }
  | { type: 'card'; id: string; config: CardPageConfig };

export interface HomePageLocaleData {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  i18n: I18nRuntimeConfig;
  deploymentVersion: string;
  pagesToShow: PageData[];
}

interface HomePageClientProps {
  data: HomePageLocaleData;
  locale: string;
}

export default function HomePageClient({ data, locale }: HomePageClientProps) {
  const sections = data.pagesToShow.flatMap((page): (SectionConfig | Exclude<PageData, { type: 'about' }>)[] =>
    page.type === 'about' ? page.sections : [page]
  );
  const links = sections.map((section) => ({
    id: section.id,
    title: 'config' in section ? section.config.title : section.title || section.id,
  }));
  const bio = sections.find((section): section is SectionConfig => section.id === 'about' && section.type === 'markdown');

  return (
    <div className="academic-home">
      <Profile author={data.author} social={data.social} locale={locale} controls={
        <>
          <LanguageToggle i18n={data.i18n} currentLocale={locale} deploymentVersion={data.deploymentVersion} />
          <ThemeToggle />
        </>
      }>
        {bio && <About content={bio.content || ''} title={bio.title} />}
      </Profile>
      <div className="academic-body">
        <Navigation links={links} label={locale === 'zh' ? '本页目录' : 'On this page'} />
        <div className="academic-sections">
          {sections.filter((section) => section !== bio).map((section) => (
            <section key={section.id} id={section.id} className="academic-section">
              {section.type === 'text' ? (
                <TextPage config={section.config} content={section.content} embedded />
              ) : (
                <>
                  <h2>{section.type === 'card' ? section.config.title : section.title}</h2>
                  {section.type === 'card' && <CardPage config={section.config} section={section.id} locale={locale} />}
                  {section.type === 'list' && <News items={section.items || []} />}
                  {section.type === 'markdown' && <About content={section.content || ''} />}
                </>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
