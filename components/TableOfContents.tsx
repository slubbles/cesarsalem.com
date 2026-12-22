'use client';

import { useEffect, useState } from 'react';
import { Icon } from './Icons';

export interface TocItem {
  id: string;
  label: string;
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) return;
    const update = () => {
      let current = items[0].id;
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 150) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="toc" aria-label="On this page">
      <div className="toc-title">
        <Icon name="list" size={14} strokeWidth={1.8} />
        <span>On this page</span>
      </div>
      <ul className="toc-list">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`toc-link${active ? ' is-active' : ''}`}
                aria-current={active ? 'location' : undefined}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
