'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { useToast } from './Toast';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to the textarea method below.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function pageText(): { title: string; body: string; url: string } {
  const title = document.querySelector('h1')?.textContent?.trim() || 'Cesar Salem';
  const body = document.querySelector('[data-page-content]')?.textContent?.replace(/\s+/g, ' ').trim() || '';
  return { title, body, url: window.location.href };
}

export function CopyPageButton() {
  const { showToast } = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const copyPage = useCallback(async () => {
    const { title, body, url } = pageText();
    const ok = await copyText(`${title}\n\n${body}\n\n${url}`);
    showToast(ok ? 'Page copied to clipboard' : 'Could not copy. Select the text manually.');
  }, [showToast]);

  const copyMarkdown = useCallback(async () => {
    const { title, body, url } = pageText();
    const ok = await copyText(`# ${title}\n\nSource: ${url}\n\n${body}\n`);
    setMenuOpen(false);
    showToast(ok ? 'Markdown copied to clipboard' : 'Could not copy. Select the text manually.');
  }, [showToast]);

  const copyLink = useCallback(async () => {
    const ok = await copyText(window.location.href);
    setMenuOpen(false);
    showToast(ok ? 'Link copied to clipboard' : 'Could not copy the link.');
  }, [showToast]);

  return (
    <div className="copy-page" ref={wrapRef}>
      <button type="button" className="copy-main" onClick={copyPage} aria-label="Copy page">
        <Icon name="copy" size={16} strokeWidth={1.7} />
        <span>Copy page</span>
      </button>
      <button
        type="button"
        className="copy-more"
        aria-label="More copy options"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <Icon name="chevron-down" size={14} strokeWidth={1.8} />
      </button>
      {menuOpen ? (
        <div className="copy-menu" role="menu">
          <button type="button" role="menuitem" onClick={copyMarkdown}>
            Copy as Markdown
          </button>
          <button type="button" role="menuitem" onClick={copyLink}>
            Copy link
          </button>
        </div>
      ) : null}
    </div>
  );
}
