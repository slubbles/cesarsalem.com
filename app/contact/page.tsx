import type { Metadata } from 'next';
import { ContactCopy } from '@/components/ContactCopy';
import { Icon } from '@/components/Icons';
import { PageHeader } from '@/components/PageHeader';
import { PageLayout } from '@/components/PageLayout';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Reach Cesar Salem by email, GitHub, X, LinkedIn, or book a 30-minute call on Calendly.',
  alternates: { canonical: '/contact/' },
};

interface ContactChannel {
  id: string;
  kicker: string;
  title: string;
  text: string;
  href: string;
  icon: 'mail' | 'github' | 'x' | 'linkedin' | 'facebook' | 'calendar';
  external: boolean;
  wide?: boolean;
}

const channels: ContactChannel[] = [
  {
    id: 'calendly',
    kicker: 'Calendly',
    title: 'Book a 30-min call',
    text: 'Pick a time that works for you on Calendly. Good for project walkthroughs and longer questions.',
    href: site.calendly,
    icon: 'calendar',
    external: true,
  },
  {
    id: 'email',
    kicker: 'Email',
    title: 'idderfsalem98@gmail.com',
    text: 'Best for project details, questions, or anything that needs more than a short message.',
    href: `mailto:${site.email}`,
    icon: 'mail',
    external: false,
  },
  {
    id: 'github',
    kicker: 'GitHub',
    title: 'github.com/slubbles',
    text: 'Source for every project on this site, plus issues and new work as it ships.',
    href: site.github,
    icon: 'github',
    external: true,
  },
  {
    id: 'x',
    kicker: 'X / Twitter',
    title: '@idderfsalem',
    text: 'Short messages, quick questions, and build updates.',
    href: site.x,
    icon: 'x',
    external: true,
  },
  {
    id: 'linkedin',
    kicker: 'LinkedIn',
    title: 'linkedin.com/in/idderfsalem',
    text: 'Professional background and a longer-form way to get in touch.',
    href: site.linkedin,
    icon: 'linkedin',
    external: true,
  },
  {
    id: 'facebook',
    kicker: 'Facebook',
    title: 'facebook.com/slubbles',
    text: 'The personal profile. Say hi or follow along there too.',
    href: site.facebook,
    icon: 'facebook',
    external: true,
  },
];

const toc = channels.map((channel) => ({ id: channel.id, label: channel.kicker }));

export default function ContactPage() {
  return (
    <PageLayout toc={toc}>
      <PageHeader
        eyebrow="Contact"
        title="Say hi"
        subtitle="Have a project, a question, or an idea worth building? Reach out directly."
      />

      <div className="card-grid two-col contact-grid">
        {channels.map((channel) => (
          <div
            className={`card card-static contact-card${channel.wide ? ' is-wide' : ''}`}
            id={channel.id}
            key={channel.kicker}
          >
            <div className="card-icon">
              <Icon name={channel.icon} size={24} strokeWidth={1.6} />
            </div>
            <h2 className="card-title contact-title">
              <a
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
              >
                {channel.title}
                <Icon name={channel.external ? 'external' : 'arrow-right'} size={15} />
              </a>
            </h2>
            <p className="card-text">{channel.text}</p>
            {channel.kicker === 'Email' ? (
              <div className="contact-actions">
                <ContactCopy email={site.email} />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="callout">
        <Icon name="info" size={17} strokeWidth={1.8} />
        <p>No form here on purpose. Book a 30-minute call on Calendly, or use email or GitHub for details.</p>
      </div>

      <div className="contact-note">
        <Icon name="map-pin" size={16} />
        <span>Based in the Philippines · UTC+8</span>
      </div>
    </PageLayout>
  );
}
