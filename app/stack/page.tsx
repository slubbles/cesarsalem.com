import type { Metadata } from 'next';
import { AppLink as Link } from '@/components/AppLink';
import { Icon } from '@/components/Icons';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';
import { stackExtras, stackGroups } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Stack & tools',
  description:
    'Cesar Salem’s stack: MCP and agent tooling, ElevenLabs and Meta Muse, Next.js, TypeScript, Python, Rust, Postgres, Stripe, Solana, and Algorand.',
  alternates: { canonical: '/stack/' },
};

const toc = [
  { id: 'agents', label: 'AI & agents' },
  { id: 'voice', label: 'Voice & video' },
  { id: 'fullstack', label: 'Full-stack' },
  { id: 'web3', label: 'Web3' },
  { id: 'toolbox', label: 'Also in the toolbox' },
];

export default function StackPage() {
  return (
    <PageLayout toc={toc}>
      <PageHeader
        eyebrow="Capabilities"
        title="Stack & tools"
        subtitle="The tools I reach for when an idea needs to become a working product."
      />

      <div className="stack-sections">
        {stackGroups.map((group) => (
          <section className="stack-section" id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
            <div className="stack-head">
              <div className="card-icon">
                <Icon name={group.icon} size={24} strokeWidth={1.6} />
              </div>
              <h2 className="section-title" id={`${group.id}-title`}>
                {group.title}
              </h2>
              <p className="stack-text">{group.text}</p>
            </div>

            <div className="tag-cloud">
              {group.items.map((item) => (
                <span className="pill-tag" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="proof-row">
              <span className="proof-label">Built with it</span>
              <div className="proof-links">
                {group.proof.map((item) => (
                  <Link href={item.href} key={item.href} className="proof-link">
                    {item.label}
                    <Icon name="arrow-right" size={14} />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <h2 className="section-title" id="toolbox">
        Also in the toolbox
      </h2>
      <div className="tag-cloud">
        {stackExtras.map((item) => (
          <span className="pill-tag" key={item}>
            {item}
          </span>
        ))}
      </div>
    </PageLayout>
  );
}
