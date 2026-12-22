import type { Metadata } from 'next';
import Image from 'next/image';
import { AppLink as Link } from '@/components/AppLink';
import { Icon } from '@/components/Icons';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';
import { site, stackGroups } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Cesar Salem is a Full Stack AI Developer in the Philippines building AI agents, voice and video tools, and full-stack products.',
  alternates: { canonical: '/about/' },
};

const toc = [
  { id: 'about-cesar', label: 'About Cesar' },
  { id: 'how-i-build', label: 'How I build' },
];

export default function AboutPage() {
  return (
    <PageLayout toc={toc}>
      <PageHeader
        eyebrow="Get started"
        title="About Cesar"
        subtitle="Full Stack AI Developer building agents, voice tools, and products that make hard technology easier to use."
      />

      <div className="about-grid" id="about-cesar">
        <div className="about-main prose">
          <p>
            I&apos;m Cesar Salem, a Full Stack AI Developer based in the Philippines. I build AI agents, voice and
            video tools, and full-stack products end to end, from the interface to the infrastructure.
          </p>
          <p>
            My work sits where agents meet real products. <Link href="/work/sentience/">Sentience</Link> gives coding
            agents memory, voice, and hands. <Link href="/work/explanimate/">Explanimate</Link> turns a repo or an idea
            into a narrated whiteboard video. <Link href="/work/voice-agent/">Voice Agent</Link> and{' '}
            <Link href="/work/quick-capture/">Quick Capture</Link> make voice interfaces practical. Earlier work
            includes <Link href="/work/snarbles/">Snarbles</Link>, a no-code token platform on Algorand and Solana,
            Solana escrow contracts, and Stripe payment flows.
          </p>
          <p>
            I like turning complicated technology into tools people can actually use. That usually means TypeScript and
            Next.js on the front, Python or Node on the back, and whatever the product needs underneath: MCP, model
            APIs, Postgres, or Solana.
          </p>
        </div>

        <aside className="about-card card card-static" aria-label="Quick facts">
          <div className="about-card-head">
            <Image src={site.avatar} alt="Cesar Salem" width={72} height={72} className="avatar" priority />
            <div>
              <div className="about-name">Cesar Salem</div>
              <div className="about-role">Full Stack AI Developer</div>
            </div>
          </div>
          <dl className="facts">
            <div>
              <dt>Based in</dt>
              <dd>Philippines · UTC+8</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>AI agents, voice and video, full-stack, Web3</dd>
            </div>
            <div>
              <dt>Public repos</dt>
              <dd>16 on GitHub</dd>
            </div>
            <div>
              <dt>Handle</dt>
              <dd>@slubbles</dd>
            </div>
          </dl>
          <div className="about-links">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-small">
              <Icon name="github" size={15} /> GitHub
            </a>
            <a href={site.x} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-small">
              <Icon name="x" size={14} /> X
            </a>
            <Link href="/contact/" className="btn btn-primary btn-small">
              Say hi
            </Link>
          </div>
        </aside>
      </div>

      <h2 className="section-title" id="how-i-build">
        How I build
      </h2>
      <div className="card-grid two-col">
        {stackGroups.map((group) => (
          <Link key={group.id} href={`/stack/#${group.id}`} className="card">
            <div className="card-icon">
              <Icon name={group.icon} size={24} strokeWidth={1.6} />
            </div>
            <h3 className="card-title">{group.title}</h3>
            <p className="card-text">{group.short}</p>
          </Link>
        ))}
      </div>
    </PageLayout>
  );
}
