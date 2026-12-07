'use client';

import { useEffect, useState } from 'react';

export interface SectionLink {
  id: string;
  title: string;
}

export default function Navigation({ links, label }: { links: SectionLink[]; label: string }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    const update = () => {
      let current = sections[0];
      const threshold = Math.min(window.innerHeight / 3, 180);
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= threshold) current = section;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1];
      }
      setActive(current?.id ?? '');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [links]);

  return (
    <nav className="section-menu" aria-label={label}>
      {links.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
          {title}
        </a>
      ))}
    </nav>
  );
}
