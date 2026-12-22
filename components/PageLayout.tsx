import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { TableOfContents, type TocItem } from './TableOfContents';

interface PageLayoutProps {
  children: ReactNode;
  toc?: TocItem[];
}

export function PageLayout({ children, toc }: PageLayoutProps) {
  return (
    <div className="docs-layout">
      <div className="docs-content" data-page-content>
        {children}
        <Footer />
      </div>
      {toc && toc.length > 0 ? (
        <aside className="toc-col">
          <TableOfContents items={toc} />
        </aside>
      ) : null}
    </div>
  );
}
