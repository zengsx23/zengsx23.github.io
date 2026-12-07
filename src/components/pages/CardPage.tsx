import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import type { CardItem, CardPageConfig } from '@/types/page';
import { getMessages } from '@/lib/i18n/messages';

function groupEntries(items: CardItem[], key: 'date' | 'title') {
  const groups = new Map<string, CardItem[]>();
  for (const item of items) {
    const label = item[key] || '';
    const group = groups.get(label);
    if (group) group.push(item);
    else groups.set(label, [item]);
  }
  return groups;
}

function PublicationFigure({ item, locale }: { item: CardItem; locale: string }) {
  if (!item.image) return null;

  const image = <Image src={item.image} alt={item.image_alt || item.title} width={560} height={315} />;
  if (!item.link) return <div className="publication-figure">{image}</div>;

  return (
    <a
      className="publication-figure"
      href={item.link}
      target="_blank"
      rel="noreferrer"
      aria-label={locale === 'zh' ? `查看《${item.title}》的项目主页` : `Project page for ${item.title}`}
    >
      {image}
    </a>
  );
}

function Publications({ items, locale }: { items: CardItem[]; locale: string }) {
  return items.map((item) => (
    <article className="publication" key={item.title}>
      <PublicationFigure item={item} locale={locale} />
      <div>
        <h3>{item.link ? <a href={item.link} target="_blank" rel="noreferrer">{item.title}</a> : item.title}</h3>
        <p className="paper-authors">{item.authors?.map((author, index) => (
          <span key={author}>{index > 0 && ', '}{author === item.highlighted_author ? <strong>{author}</strong> : author}</span>
        ))}</p>
        <p className="paper-venue">{item.venue}</p>
        {item.author_note && <p className="paper-note">{item.author_note}</p>}
        <div className="paper-resources">
          {item.arxiv && <a href={item.arxiv} target="_blank" rel="noreferrer">arXiv</a>}
          {item.code && <a href={item.code} target="_blank" rel="noreferrer">{getMessages(locale).publications.code}</a>}
          {item.link && <a href={item.link} target="_blank" rel="noreferrer">{locale === 'zh' ? '项目主页' : 'Project page'} ↗</a>}
        </div>
      </div>
    </article>
  ));
}

function Awards({ items }: { items: CardItem[] }) {
  return Array.from(groupEntries(items, 'date'), ([year, entries]) => (
    <div key={year} className="award-year">
      <h3>{year}</h3>
      <ul>{entries.map((item) => (
        <li key={item.title}>
          <span className="award-name">{item.title}</span>
          <div className="entry-detail">{item.subtitle}{item.content && <> · <strong>{item.content}</strong></>}</div>
        </li>
      ))}</ul>
    </div>
  ));
}

function Education({ items }: { items: CardItem[] }) {
  return Array.from(groupEntries(items, 'title'), ([school, degrees]) => (
    <div className="school" key={school}>
      <h3>{school}</h3>
      <ul>{degrees.map((item) => (
        <li key={item.subtitle}><span>{item.subtitle}</span><span className="entry-date">{item.date}</span></li>
      ))}</ul>
    </div>
  ));
}

export default function CardPage({ config, section, locale }: { config: CardPageConfig; section: string; locale: string }) {
  let entries;
  switch (section) {
    case 'projects':
      entries = <Publications items={config.items} locale={locale} />;
      break;
    case 'awards':
      entries = <Awards items={config.items} />;
      break;
    case 'education':
      entries = <Education items={config.items} />;
      break;
    default:
      entries = config.items.map((item) => (
        <article className="funded-project" key={item.title}>
          <span className="entry-date">{item.date}</span>
          <div>
            <h3>{item.link ? <a href={item.link}>{item.subtitle || item.title}</a> : item.subtitle || item.title}</h3>
            <p className="entry-detail">{[item.subtitle && item.title, item.secondary_title].filter(Boolean).join(' · ')}</p>
            {item.content && <ReactMarkdown>{item.content}</ReactMarkdown>}
          </div>
        </article>
      ));
  }
  return <>{config.description && <ReactMarkdown>{config.description}</ReactMarkdown>}{entries}</>;
}
