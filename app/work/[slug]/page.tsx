import type { Metadata } from 'next';
import { AppLink as Link } from '@/components/AppLink';
import { Icon } from '@/components/Icons';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';
import { getProject, projects } from '@/lib/projects';

export const dynamicParams = false;

const toc = [
  { id: 'overview-title', label: 'Overview' },
  { id: 'highlights-title', label: 'What it does' },
  { id: 'stack-title', label: 'Stack' },
];

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      title: `${project.name} · Cesar Salem`,
      description: project.description,
      url: `/work/${project.slug}/`,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const eyebrow = project.featured ? 'Selected work' : project.category;

  return (
    <PageLayout toc={toc}>
      <PageHeader eyebrow={eyebrow} title={project.name} subtitle={project.tagline} />

      <div className="project-actions">
        <a href={project.repo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
          View on GitHub <Icon name="external" size={15} />
        </a>
        {project.liveUrl ? (
          <a href={project.liveUrl} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
            Visit live site <Icon name="external" size={15} />
          </a>
        ) : null}
        <Link href="/work/" className="text-link arrow-link">
          <span aria-hidden="true">←</span> All projects
        </Link>
      </div>

      <div className="project-meta" aria-label="Project details">
        <span className="meta-item">
          <span className="meta-label">Category</span>
          <span className="meta-value">{project.category}</span>
        </span>
        <span className="meta-item">
          <span className="meta-label">Main language</span>
          <span className="meta-value">{project.language}</span>
        </span>
        <span className="meta-item meta-tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </span>
      </div>

      <section className="section" aria-labelledby="overview-title">
        <h2 className="section-title" id="overview-title">
          Overview
        </h2>
        <div className="prose project-prose">
          {project.overview.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="highlights-title">
        <h2 className="section-title" id="highlights-title">
          What it does
        </h2>
        <div className="card-grid two-col">
          {project.highlights.map((highlight) => (
            <div className="card card-static" key={highlight.title}>
              <h3 className="card-title">{highlight.title}</h3>
              <p className="card-text">{highlight.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="stack-title">
        <h2 className="section-title" id="stack-title">
          Stack
        </h2>
        <div className="tag-cloud">
          {project.stack.map((item) => (
            <span className="pill-tag" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>

      {project.note ? (
        <div className="callout">
          <Icon name="info" size={17} strokeWidth={1.8} />
          <p>{project.note}</p>
        </div>
      ) : null}

      <nav className="project-pager" aria-label="Project navigation">
        <Link href={`/work/${previous.slug}/`} className="pager-link pager-prev">
          <span className="pager-label">
            <Icon name="chevron-left" size={14} /> Previous
          </span>
          <span className="pager-title">{previous.name}</span>
        </Link>
        <Link href={`/work/${next.slug}/`} className="pager-link pager-next">
          <span className="pager-label">
            Next <Icon name="chevron-right" size={14} />
          </span>
          <span className="pager-title">{next.name}</span>
        </Link>
      </nav>
    </PageLayout>
  );
}
