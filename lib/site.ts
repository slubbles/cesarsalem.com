import type { ProjectIcon } from './projects';

export const site = {
  name: 'Cesar Salem',
  shortName: 'Cesar',
  handle: 'slubbles',
  role: 'Full Stack AI Developer',
  location: 'Philippines · UTC+8',
  url: 'https://cesarsalem.com',
  email: 'idderfsalem98@gmail.com',
  github: 'https://github.com/slubbles',
  x: 'https://x.com/idderfsalem',
  linkedin: 'https://www.linkedin.com/in/idderfsalem/',
  facebook: 'https://www.facebook.com/slubbles',
  calendly: 'https://calendly.com/idderfsalem/30min',
  avatar: '/cesar-photo.jpg',
  logo: '/cesar-photo.jpg',
  description:
    'Cesar Salem is a Full Stack AI Developer in the Philippines building AI agents, voice and video tools, and full-stack products.',
  ogDescription:
    'AI agents, voice and video tools, and full-stack products. The work of Cesar Salem, Full Stack AI Developer.',
};

export interface TopNavItem {
  label: string;
  href: string;
  icon: ProjectIcon | 'mail';
  match: (pathname: string) => boolean;
}

export const topNav: TopNavItem[] = [
  { label: 'Documentation', href: '/', icon: 'book', match: (p) => p === '/' || p.startsWith('/about') },
  { label: 'Work', href: '/work/', icon: 'layers', match: (p) => p.startsWith('/work') },
  { label: 'Stack', href: '/stack/', icon: 'terminal', match: (p) => p.startsWith('/stack') },
  { label: 'Now', href: '/now/', icon: 'spark', match: (p) => p.startsWith('/now') },
  { label: 'Contact', href: '/contact/', icon: 'mail', match: (p) => p.startsWith('/contact') },
];

export type SidebarItemKind = 'internal' | 'anchor' | 'external' | 'mailto';

export interface SidebarItem {
  label: string;
  href: string;
  kind?: SidebarItemKind;
  match?: (pathname: string) => boolean;
}

export interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export const sidebarGroups: SidebarGroup[] = [
  {
    title: 'Get started',
    items: [
      { label: 'Overview', href: '/', match: (p) => p === '/' },
      { label: 'About Cesar', href: '/about/', match: (p) => p.startsWith('/about') },
      { label: 'Now', href: '/now/', match: (p) => p.startsWith('/now') },
    ],
  },
  {
    title: 'Selected work',
    items: [
      { label: 'Sentience', href: '/work/sentience/', match: (p) => p.startsWith('/work/sentience') },
      { label: 'Explanimate', href: '/work/explanimate/', match: (p) => p.startsWith('/work/explanimate') },
      { label: 'Voice Agent', href: '/work/voice-agent/', match: (p) => p.startsWith('/work/voice-agent') },
      { label: 'Quick Capture', href: '/work/quick-capture/', match: (p) => p.startsWith('/work/quick-capture') },
      { label: 'Snarbles', href: '/work/snarbles/', match: (p) => p.startsWith('/work/snarbles') },
      { label: 'Solana Escrow', href: '/work/solana-escrow-smart-contract/', match: (p) => p.startsWith('/work/solana-escrow') },
    ],
  },
  {
    title: 'Capabilities',
    items: [
      { label: 'Stack & tools', href: '/stack/', match: (p) => p.startsWith('/stack') },
      { label: 'AI agents', href: '/stack/#agents', kind: 'anchor' },
      { label: 'Voice & video', href: '/stack/#voice', kind: 'anchor' },
      { label: 'Full-stack', href: '/stack/#fullstack', kind: 'anchor' },
      { label: 'Web3', href: '/stack/#web3', kind: 'anchor' },
    ],
  },
  {
    title: 'More',
    items: [
      { label: 'All projects', href: '/work/', match: (p) => p === '/work/' },
      { label: 'Contact', href: '/contact/', match: (p) => p.startsWith('/contact') },
    ],
  },
];

export interface HeroCard {
  kicker: string;
  title: string;
  text: string;
  href: string;
  icon: ProjectIcon;
}

export const heroCards: HeroCard[] = [
  {
    kicker: 'Agents',
    title: 'Give coding agents memory',
    text: 'Sentience gives agents long-term memory, cited recall, and browser hands.',
    href: '/work/sentience/',
    icon: 'spark',
  },
  {
    kicker: 'Voice & video',
    title: 'Make voice and video useful',
    text: 'Voice Agent answers from your docs. Quick Capture writes as you speak.',
    href: '/work/voice-agent/',
    icon: 'mic',
  },
  {
    kicker: 'Full-stack',
    title: 'Ship the whole product',
    text: 'Next.js, TypeScript, Python, Postgres, Stripe, and Solana, from blank repo to shipped.',
    href: '/stack/',
    icon: 'layers',
  },
  {
    kicker: 'Web3',
    title: 'Launch on-chain products',
    text: 'Snarbles, Solana escrow, token sales, and a $1 crowdfunding experiment.',
    href: '/work/snarbles/',
    icon: 'cube',
  },
];

export interface StackGroup {
  id: string;
  kicker: string;
  title: string;
  text: string;
  short: string;
  icon: ProjectIcon;
  items: string[];
  proof: { label: string; href: string }[];
}

export const stackGroups: StackGroup[] = [
  {
    id: 'agents',
    kicker: 'AI & agents',
    title: 'Agents that remember and act',
    text: 'MCP servers, append-only memory, long-context recall, tool use, and real browser or desktop control.',
    short: 'MCP servers, memory, recall, and real browser or desktop control.',
    icon: 'spark',
    items: ['MCP SDK', 'SubQ Savant & Snap', 'OpenCode / Codex / Hermes', 'Playwright', 'Zod', 'OpenRouter', 'DeepSeek', 'Claude Code'],
    proof: [
      { label: 'Sentience', href: '/work/sentience/' },
      { label: 'Explanimate', href: '/work/explanimate/' },
    ],
  },
  {
    id: 'voice',
    kicker: 'Voice & video',
    title: 'Voice-first tools and generated video',
    text: 'Realtime speech-to-text, natural voice agents, knowledge-grounded answers, whiteboard explainers, and render quality checks.',
    short: 'Voice agents, live transcription, whiteboard explainers, render checks.',
    icon: 'wave',
    items: ['ElevenLabs Agents', 'ElevenLabs Scribe realtime', 'Meta Muse models', 'Gemini Live', 'ffmpeg', 'Skia / Chrome rendering', 'tldraw / Excalidraw', 'Python'],
    proof: [
      { label: 'Voice Agent', href: '/work/voice-agent/' },
      { label: 'Quick Capture', href: '/work/quick-capture/' },
      { label: 'Explanimate', href: '/work/explanimate/' },
      { label: 'Video Watcher', href: '/work/video-watcher-helper/' },
    ],
  },
  {
    id: 'fullstack',
    kicker: 'Full-stack',
    title: 'From interface to infrastructure',
    text: 'Product interfaces, APIs, databases, auth, payments, and deployment. The unglamorous parts included.',
    short: 'Next.js and React, Python or Node, Postgres, auth, payments, deploy.',
    icon: 'layers',
    items: ['Next.js 14–16', 'React 18–19', 'TypeScript', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Prisma', 'Kysely', 'SQLite', 'Redis', 'Better Auth', 'Stripe', 'Tailwind CSS', 'shadcn/ui', 'Docker'],
    proof: [
      { label: 'Snip Labs', href: '/work/snippet-manager/' },
      { label: 'TaskFlow', href: '/work/task-flow/' },
      { label: 'Stripe Payments', href: '/work/stripe-integration/' },
    ],
  },
  {
    id: 'web3',
    kicker: 'Web3',
    title: 'On-chain products with real users',
    text: 'Smart contracts, token platforms, escrow, vesting, wallets, and the frontends that make them usable.',
    short: 'Solana and Algorand contracts, escrow, token sales, wallets, frontends.',
    icon: 'cube',
    items: ['Solana', 'Rust', 'Anchor 0.28–0.32', 'SPL Token', 'Metaplex', 'Algorand SDK', 'Pera Wallet', 'SOON Network', 'IPFS / Filebase', 'Supabase'],
    proof: [
      { label: 'Snarbles', href: '/work/snarbles/' },
      { label: 'Solana Escrow', href: '/work/solana-escrow-smart-contract/' },
      { label: 'Token Sale Platform', href: '/work/custom-escrow-frontend/' },
      { label: 'One Dollar Ventures', href: '/work/odv/' },
    ],
  },
];

export const stackExtras = [
  'Tailwind CSS',
  'shadcn/ui',
  'Radix UI',
  'Base UI',
  'Motion / Framer Motion',
  'Three.js',
  'React Three Fiber',
  'Vitest',
  'Jest',
  'Playwright',
  'GitHub Actions',
  'Vercel',
  'Netlify',
  'Railway',
  'Cloudflare',
  'nginx',
  'systemd',
  'pnpm',
];

export const askSuggestions = [
  'What does Cesar build?',
  'What is Sentience?',
  "What is Cesar's stack?",
  'How do I contact Cesar?',
];

export const nowCards: { kicker: string; title: string; text: string; href: string; linkLabel: string; icon: ProjectIcon }[] = [
  {
    kicker: 'Building',
    title: 'Sentience',
    text: 'Giving coding agents an append-only session log, full-context recall, and real hands in the browser and on Windows.',
    href: '/work/sentience/',
    linkLabel: 'Read the project',
    icon: 'spark',
  },
  {
    kicker: 'Exploring',
    title: 'Agent memory and interfaces',
    text: 'Long-context recall, voice-first agents, AI video, and developer tools that make coding agents more capable.',
    href: '/stack/',
    linkLabel: 'See the stack',
    icon: 'wave',
  },
];
