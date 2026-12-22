import { AppLink as Link } from './AppLink';
import type { Project } from '@/lib/projects';
import { Icon } from './Icons';

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <Link href={`/work/${project.slug}/`} className="card card-project">
      <div className="card-icon">
        <Icon name={project.icon} size={24} strokeWidth={1.6} />
      </div>
      <h2 className="card-title">{project.name}</h2>
      <p className="card-text">{compact ? (project.homeBlurb ?? project.tagline) : project.description}</p>
    </Link>
  );
}
