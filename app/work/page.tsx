import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';
import { WorkExplorer } from '@/components/WorkExplorer';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'All of Cesar Salem’s public projects: AI agents, voice and video tools, full-stack products, and Web3 systems.',
  alternates: { canonical: '/work/' },
};

const toc = [{ id: 'all-projects', label: 'All projects' }];

export default function WorkPage() {
  return (
    <PageLayout toc={toc}>
      <PageHeader
        eyebrow="Work"
        title="All projects"
        subtitle="AI agents, voice and video tools, full-stack products, and Web3 systems. Fifteen public projects, from flagship builds to experiments."
      />
      <div id="all-projects">
        <WorkExplorer />
      </div>
    </PageLayout>
  );
}
