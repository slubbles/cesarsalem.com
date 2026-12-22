import { AppLink as Link } from '@/components/AppLink';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';

export default function NotFound() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="404"
        title="Page not found"
        subtitle="That page does not exist. Try the overview or search all projects."
        showCopy={false}
      />
      <div className="home-actions">
        <Link href="/" className="btn btn-primary">
          Back to overview
        </Link>
        <Link href="/work/" className="text-link arrow-link">
          Browse all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="callout">
        <p>
          Looking for something specific? Press <kbd>Ctrl K</kbd> to search pages and projects.
        </p>
      </div>
    </PageLayout>
  );
}
