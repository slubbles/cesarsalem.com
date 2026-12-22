'use client';

import { usePathname, useRouter } from 'next/navigation';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { answerQuestion, type AskAnswer } from '@/lib/ask';
import { projects, type ProjectIcon } from '@/lib/projects';
import { askSuggestions, sidebarGroups, site, topNav, type SidebarItem } from '@/lib/site';
import { AppLink as Link } from './AppLink';
import { Icon } from './Icons';
import { LogoPhoto } from './Logo';
import { ThemeToggle } from './ThemeToggle';

interface ShellProps {
  children: ReactNode;
}

type PaletteIcon = ProjectIcon | 'arrow-right' | 'github' | 'x' | 'linkedin' | 'facebook' | 'mail' | 'calendar';

interface PaletteItem {
  id: string;
  group: 'Pages' | 'Projects' | 'Elsewhere';
  label: string;
  hint: string;
  keywords: string;
  icon: PaletteIcon;
  href: string;
  kind: 'internal' | 'external' | 'mailto';
}

function Logo({ showWord = false, onNavigate }: { showWord?: boolean; onNavigate?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label="Cesar Salem, home" onClick={onNavigate}>
      <LogoPhoto size={32} priority />
      {showWord ? <span className="logo-word">Cesar Salem</span> : null}
    </Link>
  );
}

function SidebarLink({
  item,
  pathname,
  onNavigate,
}: {
  item: SidebarItem;
  pathname: string;
  onNavigate?: () => void;
}) {
  const active = Boolean(item.match?.(pathname));
  const className = `side-link${active ? ' is-active' : ''}`;
  const kind = item.kind ?? 'internal';

  if (kind === 'external') {
    return (
      <a href={item.href} className={className} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
        <span>{item.label}</span>
        <Icon name="external" size={13} className="side-link-ext" />
      </a>
    );
  }
  if (kind === 'mailto') {
    return (
      <a href={item.href} className={className} onClick={onNavigate}>
        <span>{item.label}</span>
      </a>
    );
  }
  if (kind === 'anchor') {
    return (
      <a href={item.href} className={className} onClick={onNavigate}>
        <span>{item.label}</span>
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} aria-current={active ? 'page' : undefined} onClick={onNavigate}>
      <span>{item.label}</span>
    </Link>
  );
}

function SidebarNav({
  pathname,
  onNavigate,
  onSearch,
  onRandom,
}: {
  pathname: string;
  onNavigate?: () => void;
  onSearch: () => void;
  onRandom: () => void;
}) {
  return (
    <>
      <div className="side-search-row">
        <button type="button" className="side-search" onClick={onSearch}>
          <span className="side-search-left">
            <Icon name="search" size={16} strokeWidth={1.8} />
            <span>
              Search...<span className="sr-only"> pages and projects</span>
            </span>
          </span>
          <kbd>Ctrl K</kbd>
        </button>
        <button type="button" className="side-sparkle" onClick={onRandom} aria-label="Open a random project" title="Open a random project">
          <Icon name="sparkle" size={17} strokeWidth={1.6} />
        </button>
      </div>
      <nav className="side-nav" aria-label="Pages">
        {sidebarGroups.map((group) => (
          <div className="side-group" key={group.title}>
            <h3 className="side-group-title">{group.title}</h3>
            <ul className="side-list">
              {group.items.map((item) => (
                <li key={item.label}>
                  <SidebarLink item={item} pathname={pathname} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}

function SidebarFooter({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="side-footer">
      <a href={site.github} className="side-footer-link" target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
        <span>GitHub</span>
        <Icon name="external" size={13} />
      </a>
      <a href={site.x} className="side-footer-link" target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
        <span>X / Twitter</span>
        <Icon name="external" size={13} />
      </a>
      <Link href="/contact/" className="side-footer-link" onClick={onNavigate}>
        <span>Say hi</span>
        <Icon name="arrow-up-right" size={13} />
      </Link>
    </div>
  );
}

function AskBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [asked, setAsked] = useState('');
  const [answer, setAnswer] = useState<AskAnswer | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ask = useCallback((raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setQuery(text);
    setAsked(text);
    setAnswer(answerQuestion(text));
    setOpen(true);
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(query);
  };

  const reset = () => {
    setQuery('');
    setAsked('');
    setAnswer(null);
    inputRef.current?.focus();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'i') {
        event.preventDefault();
        setOpen(true);
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const panelId = 'ask-panel';

  return (
    <div className="ask-dock">
      <div className="ask-wrap" ref={wrapRef}>
        {open ? (
          <div className="ask-panel" id={panelId}>
            <div className="ask-panel-head">
              <span className="ask-panel-kicker">
                <Icon name="list" size={14} />
                Quick answers
              </span>
              <button type="button" className="icon-btn ask-close" onClick={() => setOpen(false)} aria-label="Close answers">
                <Icon name="close" size={16} />
              </button>
            </div>

            {answer ? (
              <div className="ask-answer" aria-live="polite">
                <p className="ask-question">{asked}</p>
                <p className="ask-answer-text">{answer.text}</p>
                <div className="ask-links">
                  {answer.links.map((link) =>
                    link.external ? (
                      <a key={link.href} href={link.href} className="ask-link" target="_blank" rel="noopener noreferrer">
                        {link.label}
                        <Icon name="arrow-up-right" size={13} />
                      </a>
                    ) : (
                      <Link key={link.href} href={link.href} className="ask-link" onClick={() => setOpen(false)}>
                        {link.label}
                        <Icon name="arrow-right" size={13} />
                      </Link>
                    ),
                  )}
                </div>
                <button type="button" className="ask-again" onClick={reset}>
                  Back to all questions
                </button>
              </div>
            ) : (
              <div className="ask-suggestions">
                <p className="ask-hint">Short answers from a fixed file about Cesar&apos;s work. Pick a question or type keywords.</p>
                <div className="ask-chips">
                  {askSuggestions.map((suggestion) => (
                    <button key={suggestion} type="button" className="ask-chip" onClick={() => ask(suggestion)}>
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}

        <form className="ask-bar" onSubmit={onSubmit} role="search" aria-label="Quick answers about Cesar">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (answer) setAnswer(null);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setOpen(false);
                inputRef.current?.blur();
              }
            }}
            placeholder="Quick answers about Cesar"
            aria-label="Quick answers about Cesar"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={panelId}
            autoComplete="off"
            spellCheck={false}
          />
          <span className="ask-hint-key" aria-hidden="true">
            Ctrl+I
          </span>
          <button type="submit" className="ask-send" disabled={!query.trim()} aria-label="Show answer">
            <Icon name="send" size={15} strokeWidth={2} />
          </button>
        </form>
      </div>
    </div>
  );
}

function CommandPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const pages: PaletteItem[] = [
      { id: 'page-home', group: 'Pages', label: 'Overview', hint: 'Documentation home', keywords: 'home start overview build with cesar documentation', icon: 'book', href: '/', kind: 'internal' },
      { id: 'page-about', group: 'Pages', label: 'About Cesar', hint: 'The short version and how I build', keywords: 'about bio who background philippines', icon: 'user', href: '/about/', kind: 'internal' },
      { id: 'page-now', group: 'Pages', label: 'Now', hint: 'What I am focused on', keywords: 'now current focus building exploring', icon: 'spark', href: '/now/', kind: 'internal' },
      { id: 'page-work', group: 'Pages', label: 'All projects', hint: 'Every public project, searchable', keywords: 'work projects repos repositories portfolio', icon: 'grid', href: '/work/', kind: 'internal' },
      { id: 'page-stack', group: 'Pages', label: 'Stack & tools', hint: 'AI agents, voice, full-stack, Web3', keywords: 'stack tools tech capabilities skills', icon: 'layers', href: '/stack/', kind: 'internal' },
      { id: 'page-contact', group: 'Pages', label: 'Contact', hint: 'Email, GitHub, X, LinkedIn, Facebook', keywords: 'contact email reach say hi message', icon: 'mail', href: '/contact/', kind: 'internal' },
    ];
    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      label: project.name,
      hint: project.tagline,
      keywords: `${project.name} ${project.tagline} ${project.description} ${project.category} ${project.tags.join(' ')} ${project.language}`,
      icon: project.icon,
      href: `/work/${project.slug}/`,
      kind: 'internal',
    }));
    const elsewhere: PaletteItem[] = [
      { id: 'else-github', group: 'Elsewhere', label: 'GitHub', hint: 'github.com/slubbles', keywords: 'github code repos slubbles', icon: 'github', href: site.github, kind: 'external' },
      { id: 'else-x', group: 'Elsewhere', label: 'X / Twitter', hint: '@idderfsalem', keywords: 'x twitter idderfsalem', icon: 'x', href: site.x, kind: 'external' },
      { id: 'else-linkedin', group: 'Elsewhere', label: 'LinkedIn', hint: 'linkedin.com/in/idderfsalem', keywords: 'linkedin work experience idderfsalem', icon: 'linkedin', href: site.linkedin, kind: 'external' },
      { id: 'else-facebook', group: 'Elsewhere', label: 'Facebook', hint: 'facebook.com/slubbles', keywords: 'facebook fb social slubbles', icon: 'facebook', href: site.facebook, kind: 'external' },
      { id: 'else-calendly', group: 'Elsewhere', label: 'Book a 30-min call', hint: 'calendly.com/idderfsalem/30min', keywords: 'calendly book call meeting schedule 30min 30 min appointment', icon: 'calendar', href: site.calendly, kind: 'external' },
      { id: 'else-email', group: 'Elsewhere', label: 'Email', hint: site.email, keywords: 'email mail contact idderfsalem98', icon: 'mail', href: `mailto:${site.email}`, kind: 'mailto' },
    ];
    return [...pages, ...projectItems, ...elsewhere];
  }, []);

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
      return items.filter((item) => item.group !== 'Projects' || ['sentience', 'explanimate', 'snarbles'].includes(item.id.replace('project-', '')));
    }
    return items.filter((item) => {
      const haystack = `${item.label} ${item.hint} ${item.keywords}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [items, query]);

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(timer);
      previousFocus.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    const active = filtered[activeIndex];
    if (active) {
      document.getElementById(`palette-option-${active.id}`)?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, filtered]);

  const runItem = useCallback(
    (item: PaletteItem | undefined) => {
      if (!item) return;
      onClose();
      if (item.kind === 'internal') {
        router.push(item.href);
      } else if (item.kind === 'external') {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = item.href;
      }
    },
    [onClose, router],
  );

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => (filtered.length ? (index - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runItem(filtered[activeIndex]);
    } else if (event.key === 'Tab') {
      event.preventDefault();
    }
  };

  const groups: PaletteItem['group'][] = ['Pages', 'Projects', 'Elsewhere'];
  let flatIndex = -1;
  const activeItem = filtered[activeIndex];

  return (
    <div
      className="palette-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-labelledby="palette-title"
        ref={dialogRef}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onClose();
          }
        }}
      >
        <h2 id="palette-title" className="sr-only">
          Search Cesar Salem&apos;s portfolio
        </h2>
        <div className="palette-search">
          <Icon name="search" size={18} strokeWidth={1.8} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-autocomplete="list"
            aria-activedescendant={activeItem ? `palette-option-${activeItem.id}` : undefined}
            placeholder="Search pages and projects..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd>Esc</kbd>
        </div>

        <div className="palette-results" id="palette-results" role="listbox" aria-label="Search results">
          {filtered.length === 0 ? (
            <div className="palette-empty">
              <p>No matches for &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setQuery('');
                  setActiveIndex(0);
                  inputRef.current?.focus();
                }}
              >
                Clear search
              </button>
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div className="palette-group" key={group}>
                  <div className="palette-group-title">{group}</div>
                  {groupItems.map((item) => {
                    flatIndex += 1;
                    const index = flatIndex;
                    const active = index === activeIndex;
                    return (
                      <button
                        key={item.id}
                        id={`palette-option-${item.id}`}
                        type="button"
                        role="option"
                        aria-selected={active}
                        className={`palette-item${active ? ' is-active' : ''}`}
                        onMouseMove={() => setActiveIndex(index)}
                        onClick={() => runItem(item)}
                      >
                        <span className="palette-item-icon">
                          <Icon name={item.icon} size={18} />
                        </span>
                        <span className="palette-item-text">
                          <span className="palette-item-label">{item.label}</span>
                          <span className="palette-item-hint">{item.hint}</span>
                        </span>
                        <Icon name={item.kind === 'external' ? 'external' : 'arrow-right'} size={15} className="palette-item-go" />
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="palette-foot" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>Enter</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}

export function Shell({ children }: ShellProps) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  const normalizedPath = useMemo(() => {
    if (!pathname) return '/';
    return pathname.endsWith('/') ? pathname : `${pathname}/`;
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const locked = mobileOpen || paletteOpen;
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen, paletteOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const menuButton = menuButtonRef.current;
    const drawer = drawerRef.current;
    const timer = window.setTimeout(() => {
      drawer?.querySelector<HTMLButtonElement>('.drawer-close')?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !drawer) return;
      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      (previous ?? menuButton)?.focus?.();
    };
  }, [mobileOpen]);

  const openSearch = useCallback(() => {
    setMobileOpen(false);
    setPaletteOpen(true);
  }, []);

  const openRandom = useCallback(() => {
    const candidates = projects.filter((project) => !normalizedPath.startsWith(`/work/${project.slug}/`));
    const pool = candidates.length > 0 ? candidates : projects;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setMobileOpen(false);
    router.push(`/work/${pick.slug}/`);
  }, [normalizedPath, router]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Sidebar">
        <div className="sidebar-scroll">
          <div className="side-top">
            <Logo />
            <ThemeToggle />
          </div>
          <SidebarNav pathname={normalizedPath} onSearch={openSearch} onRandom={openRandom} />
        </div>
        <SidebarFooter />
      </aside>

      <header className="mobile-topbar">
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-btn"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <Icon name="menu" size={20} />
        </button>
        <Logo showWord />
        <Link href="/contact/" className="pill pill-light">
          Say hi
        </Link>
      </header>

      <nav className="docs-tabs" aria-label="Primary">
        {topNav.map((item) => {
          const active = item.match(normalizedPath);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`docs-tab${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon name={item.icon} size={16} strokeWidth={1.7} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <main id="main-content" className="docs-main" tabIndex={-1}>
        <div key={normalizedPath} className="page-content">
          {children}
        </div>
      </main>

      {mobileOpen ? (
        <div className="drawer-layer">
          <button type="button" className="drawer-overlay" aria-label="Close navigation menu" onClick={closeMobile} />
          <aside className="drawer" role="dialog" aria-modal="true" aria-label="Navigation" ref={drawerRef}>
            <div className="drawer-head">
              <Logo showWord onNavigate={closeMobile} />
              <button type="button" className="icon-btn drawer-close" aria-label="Close navigation menu" onClick={closeMobile}>
                <Icon name="close" size={20} />
              </button>
            </div>
            <div className="drawer-scroll">
              <SidebarNav pathname={normalizedPath} onNavigate={closeMobile} onSearch={openSearch} onRandom={openRandom} />
            </div>
            <div className="drawer-foot">
              <ThemeToggle />
              <span className="sidebar-foot-text">Built in the Philippines</span>
            </div>
          </aside>
        </div>
      ) : null}

      {paletteOpen ? <CommandPalette onClose={closePalette} /> : null}
      <AskBar />
    </div>
  );
}
