import type { Metadata } from 'next';
import { AppLink as Link } from '@/components/AppLink';
import { Icon } from '@/components/Icons';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';
import { ProjectCard } from '@/components/ProjectCard';
import { featuredProjects, homeMoreProjects } from '@/lib/projects';
import { heroCards, site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Cesar Salem · Full Stack AI Developer' },
  description: site.description,
  alternates: { canonical: '/' },
};

const toc = [
  { id: 'selected-work', label: 'Selected work' },
  { id: 'more-work', label: 'More from the repos' },
];

export default function HomePage() {
  return (
    <PageLayout toc={toc}>
      <PageHeader
        eyebrow="Get started"
        title="Build with Cesar"
        subtitle="Full Stack AI Developer turning hard technology into AI agents, voice tools, and useful products."
      />
      <p className="page-intro">
        From agent memory and voice interfaces to on-chain products, I take ideas from a blank repo to something people
        can use.
      </p>

      <div className="card-grid home-pillars">
        {heroCards.map((card) => (
          <Link key={card.kicker} href={card.href} className="card">
            <div className="card-icon">
              <Icon name={card.icon} size={24} strokeWidth={1.6} />
            </div>
            <h2 className="card-title">{card.title}</h2>
            <p className="card-text">{card.text}</p>
          </Link>
        ))}
      </div>

      <Link href="/about/" className="card card-wide">
        <div className="card-icon">
          <Icon name="info" size={24} strokeWidth={1.6} />
        </div>
        <h2 className="card-title">Not sure where to start?</h2>
        <p className="card-text">Read the short version, or browse all 15 projects and see how I build.</p>
      </Link>

      <h2 className="section-title" id="selected-work">
        Selected work
      </h2>
      <div className="card-grid home-featured">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} compact />
        ))}
        <Link href="/work/" className="card card-project">
          <div className="card-icon">
            <Icon name="grid" size={24} strokeWidth={1.6} />
          </div>
          <h2 className="card-title">All projects</h2>
          <p className="card-text">Search and filter every public repository, from AI agents to Web3.</p>
        </Link>
      </div>

      <h2 className="section-title" id="more-work">
        More from the repos
      </h2>
      <div className="resource-grid">
        {homeMoreProjects.map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}/`} className="resource-card">
            <span className="resource-icon">
              <Icon name={project.icon} size={22} strokeWidth={1.6} />
            </span>
            <span className="resource-text">
              <span className="resource-title">{project.name}</span>
              <span className="resource-desc">{project.tagline}</span>
            </span>
            <Icon name="arrow-right" size={17} className="resource-arrow" />
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
