import type { ReactNode } from 'react';
import { CopyPageButton } from './CopyPageButton';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
  showCopy?: boolean;
}

export function PageHeader({ eyebrow, title, subtitle, showCopy = true }: PageHeaderProps) {
  return (
    <header className="page-head">
      <div className="eyebrow">{eyebrow}</div>
      <div className="title-row">
        <h1>{title}</h1>
        {showCopy ? <CopyPageButton /> : null}
      </div>
      {subtitle ? <p className="page-sub">{subtitle}</p> : null}
    </header>
  );
}
