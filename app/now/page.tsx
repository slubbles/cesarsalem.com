import type { Metadata } from 'next';
import { AppLink as Link } from '@/components/AppLink';
import { Icon } from '@/components/Icons';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';
import { nowCards } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Now',
  description: 'What Cesar Salem is focused on right now: Sentience, agent memory and interfaces, and open source.',
  alternates: { canonical: '/now/' },
};

const toc = [
  { id: 'now', label: 'Now' },
  { id: 'watching', label: 'Watching on GitHub' },
];

const watching = [
  {
    repo: 'heygen-com/hyperframes',
    name: 'HyperFrames',
    text: 'Open-source AI video editing. Write HTML, render MP4.',
    href: 'https://github.com/heygen-com/hyperframes',
  },
  {
    repo: 'anomalyco/opencode',
    name: 'OpenCode',
    text: 'The open-source coding agent.',
    href: 'https://github.com/anomalyco/opencode',
  },
  {
    repo: 'remotion-dev/remotion',
    name: 'Remotion',
    text: 'Make videos programmatically with React.',
    href: 'https://github.com/remotion-dev/remotion',
  },
  {
    repo: 'NousResearch/hermes-agent',
    name: 'Hermes Agent',
    text: 'An agent that grows with you.',
    href: 'https://github.com/NousResearch/hermes-agent',
  },
  {
    repo: 'supermemoryai/supermemory',
    name: 'Supermemory',
    text: 'A memory and context engine for AI applications.',
    href: 'https://github.com/supermemoryai/supermemory',
  },
  {
    repo: 'screenpipe/screenpipe',
    name: 'Screenpipe',
    text: 'Local-first recording to find work worth automating.',
    href: 'https://github.com/screenpipe/screenpipe',
  },
];

export default function NowPage() {
  return (
    <PageLayout toc={toc}>
      <PageHeader eyebrow="Get started" title="Now" subtitle="What I'm focused on at the moment." />

      <div className="card-grid two-col now-grid" id="now">
        {nowCards.map((card) => (
          <Link key={card.title} href={card.href} className="card">
            <div className="card-icon">
              <Icon name={card.icon} size={24} strokeWidth={1.6} />
            </div>
            <h2 className="card-title">{card.title}</h2>
            <p className="card-text">{card.text}</p>
            <span className="card-cta">
              {card.linkLabel} <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>

      <h2 className="section-title" id="watching">
        Watching on GitHub
      </h2>
      <p className="section-lead">
        A few repositories from my star list that are shaping how I think about agents, memory, and video.
      </p>
      <div className="resource-grid">
        {watching.map((item) => (
          <a key={item.repo} href={item.href} className="resource-card" target="_blank" rel="noopener noreferrer">
            <span className="resource-icon">
              <Icon name="branch" size={22} strokeWidth={1.6} />
            </span>
            <span className="resource-text">
              <span className="resource-title">{item.name}</span>
              <span className="resource-desc">{item.text}</span>
            </span>
            <Icon name="external" size={16} className="resource-arrow" />
          </a>
        ))}
      </div>
    </PageLayout>
  );
}
