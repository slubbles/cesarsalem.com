'use client';

import { useMemo, useState } from 'react';
import { categories, projects, type Category } from '@/lib/projects';
import { Icon } from './Icons';
import { ProjectCard } from './ProjectCard';

type Filter = 'All' | Category;

const filters: Filter[] = ['All', ...categories];

export function WorkExplorer() {
  const [active, setActive] = useState<Filter>('All');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map = new Map<Filter, number>();
    map.set('All', projects.length);
    for (const category of categories) {
      map.set(
        category,
        projects.filter((project) => project.category === category).length,
      );
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const tokens = query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return projects.filter((project) => {
      if (active !== 'All' && project.category !== active) return false;
      if (tokens.length === 0) return true;
      const haystack = [
        project.name,
        project.tagline,
        project.description,
        project.category,
        project.language,
        ...project.tags,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [active, query]);

  const hasFilters = active !== 'All' || query.trim().length > 0;

  const clearFilters = () => {
    setActive('All');
    setQuery('');
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <div className="work-explorer">
      <div className="work-controls">
        <label className="work-search">
          <span className="sr-only">Search projects</span>
          <Icon name="search" size={17} strokeWidth={1.8} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, stacks, or ideas..."
            autoComplete="off"
            spellCheck={false}
          />
          {query ? (
            <button type="button" className="work-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <Icon name="close" size={14} />
            </button>
          ) : null}
        </label>
        <div className="work-filters" role="group" aria-label="Filter projects by category">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className="filter-chip"
              data-active={active === filter}
              aria-pressed={active === filter}
              onClick={() => setActive(filter)}
            >
              {filter}
              <span className="filter-count">{counts.get(filter) ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="work-meta" aria-live="polite">
        <span>
          Showing {filtered.length} of {projects.length} projects
        </span>
        {hasFilters ? (
          <button type="button" className="text-link" onClick={clearFilters}>
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <div className="card-grid work-grid">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <Icon name="search" size={24} />
          </div>
          <h2>No projects match that search.</h2>
          <p>Try a different keyword or clear the filters to see all {projects.length} projects.</p>
          <button type="button" className="btn btn-primary" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
