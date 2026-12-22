export type Category = 'AI & agents' | 'Voice & video' | 'Full-stack' | 'Web3' | 'Other';

export type ProjectIcon =
  | 'spark'
  | 'mic'
  | 'layers'
  | 'wave'
  | 'video'
  | 'cube'
  | 'shield'
  | 'card'
  | 'book'
  | 'check'
  | 'wallet'
  | 'coin'
  | 'branch'
  | 'rocket'
  | 'file'
  | 'user'
  | 'terminal'
  | 'grid';

export interface ProjectHighlight {
  title: string;
  text: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  homeBlurb?: string;
  category: Category;
  language: string;
  repo: string;
  liveUrl?: string;
  featured?: boolean;
  order: number;
  tags: string[];
  icon: ProjectIcon;
  overview: string[];
  highlights: ProjectHighlight[];
  stack: string[];
  note?: string;
}

export const categories: Category[] = [
  'AI & agents',
  'Voice & video',
  'Full-stack',
  'Web3',
  'Other',
];

export const projects: Project[] = [
  {
    slug: 'sentience',
    name: 'Sentience',
    tagline: 'Memory, voice, and hands for coding agents.',
    description:
      'An MCP server that gives any coding agent an append-only session log, full-context recall, voice tools, and real browser and desktop hands.',
    homeBlurb: 'Append-only session memory, cited full-context recall, and real browser and desktop hands.',
    category: 'AI & agents',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/sentience',
    featured: true,
    order: 1,
    tags: ['MCP', 'Agent memory', 'Playwright', 'SubQ'],
    icon: 'spark',
    overview: [
      'Sentience gives coding agents a memory of the whole session, plus voice, screen, and hands. Every turn, tool call, file read, screenshot note, and decision is written as one line in an append-only session log.',
      'When a question needs history, the rendered log goes to SubQ Savant in one request. Answers come back with citations to the log entries they used. There is no vector database, no embeddings, and no separate retrieval step.',
    ],
    highlights: [
      {
        title: 'Append-only session log',
        text: 'One JSONL file per session. Nothing is deleted or rewritten, and the full text is always one expand call away.',
      },
      {
        title: 'Full-context recall',
        text: 'The whole log is sent to subq-savant-1.4 in a single request, with entry citations and token counts in the response.',
      },
      {
        title: 'Label-only curation',
        text: 'subq-snap-1.3 labels entries important, routine, or noise. Labels change how entries are shown, not what is stored.',
      },
      {
        title: '16-tool MCP server',
        text: 'Memory tools, browser hands through Playwright, and Windows desktop hands, gated by settings.',
      },
      {
        title: 'Voice bridge',
        text: 'The OpenCode voice plugin logs spoken turns to the same session log and sends its voice tools through the Sentience core.',
      },
    ],
    stack: ['TypeScript', 'Node.js', 'MCP SDK', 'Playwright', 'Zod', 'SubQ Savant & Snap', 'tsx'],
    note: 'The README reports 69 of 69 tests passing. MIT licensed.',
  },
  {
    slug: 'explanimate',
    name: 'Explanimate',
    tagline: 'Turn any repo, article, or topic into a narrated whiteboard video.',
    description:
      'Reads a repo, article, X post, or plain topic and turns it into a short narrated whiteboard explainer with an editable board.',
    homeBlurb: 'Paste a repo, article, or topic. Get a narrated whiteboard video and an editable board.',
    category: 'Voice & video',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/explanimate',
    featured: true,
    order: 2,
    tags: ['Meta Muse', 'Next.js', 'MCP', 'Video'],
    icon: 'video',
    overview: [
      'Explanimate reads a GitHub repo, an article, an X post, or a plain topic and makes a short video that draws how it works, with a voice explaining each part in plain words.',
      "Meta's Muse Spark model plans the explanation and checks every box it draws against the real files. The drawing is also exported as a board that can be opened and edited in tldraw or Excalidraw.",
    ],
    highlights: [
      {
        title: 'Three formats plus Auto',
        text: 'Short, Deep, or Anatomy, or let Muse Spark choose the right depth for the source.',
      },
      {
        title: 'Tap a box to go deeper',
        text: 'After a repo video, tap any box for a short explanation, a deeper dive, or a what-breaks-at-scale question.',
      },
      {
        title: 'Editable boards',
        text: 'Download the drawing for tldraw or Excalidraw and keep editing it.',
      },
      {
        title: 'Built for coding agents',
        text: 'An /explanimate MCP server works inside Claude Code, Cursor, Codex, and Muse Code.',
      },
      {
        title: 'Rendered and checked',
        text: 'Boards render to 1920x1080 MP4 with captions. Frames are checked for cut-off words and blank frames, and the voiceover is transcribed and compared with the script.',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Meta Muse', 'Better Auth', 'Kysely', 'ffmpeg', 'Skia / Chrome', 'MCP'],
    note: 'Built with Meta Muse models for planning, icons, and voiceover checks. MIT licensed.',
  },
  {
    slug: 'snarbles',
    name: 'Snarbles',
    tagline: 'No-code token creation on Algorand and Solana.',
    description:
      'A no-code platform for creating and managing tokens on Algorand and Solana, with wallet flows, analytics, and verification.',
    homeBlurb: 'Create and manage tokens on Algorand and Solana from one guided, no-code dashboard.',
    category: 'Web3',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/snarbles',
    liveUrl: 'https://snarbles.xyz/',
    featured: true,
    order: 3,
    tags: ['Algorand', 'Solana', 'Next.js', 'Supabase'],
    icon: 'cube',
    overview: [
      'Snarbles is a no-code token creation platform built for Algorand and Solana. The goal is simple: let someone launch and manage a token from a guided interface instead of writing contracts by hand.',
      'The product covers creation, metadata, analytics, verification, and wallet-based access in one dashboard.',
    ],
    highlights: [
      {
        title: 'Guided token creation',
        text: 'A visual builder with rich metadata, social links, and options such as mintable, burnable, and pausable tokens.',
      },
      {
        title: 'Portfolio and analytics',
        text: 'A dashboard for token metrics, transaction history, and performance across supported networks.',
      },
      {
        title: 'Verification and trust signals',
        text: 'Token security analysis, verification badges, contract inspection, and a public registry of verified tokens.',
      },
      {
        title: 'Wallet-first access',
        text: 'Pera Wallet on Algorand and Solana wallet adapters, with no traditional account required for core actions.',
      },
      {
        title: 'Payment and credit system',
        text: 'ALGO and USDT payments with dynamic pricing, balances, and transaction tracking.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Algorand SDK', 'Pera Wallet', 'Solana web3.js', 'Anchor', 'Metaplex', 'Filebase'],
    note: 'The README lists Algorand mainnet as operational and Solana devnet as temporarily unavailable.',
  },
  {
    slug: 'voice-agent',
    name: 'Voice Agent',
    tagline: 'Talk or type. The agent answers from a knowledge folder.',
    description:
      'A voice RAG pipeline: ask by voice or text and get answers grounded in a folder of Markdown docs. Swap the docs and deploy.',
    category: 'Voice & video',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/voice-agent',
    order: 4,
    tags: ['ElevenLabs', 'Next.js', 'RAG', 'FastAPI'],
    icon: 'mic',
    overview: [
      'Voice Agent is a voice RAG pipeline. You can talk or type, and the agent answers from a knowledge folder made of Markdown collections.',
      'It is built to be forked: swap the documents, sync the tools, and deploy. Extra tools plug in through a capabilities registry without changing speech-to-text or text-to-speech.',
    ],
    highlights: [
      {
        title: 'Natural voice loop',
        text: 'ElevenLabs Agents handle speech-to-text, barge-in, and text-to-speech.',
      },
      {
        title: 'Answers from your docs',
        text: 'Lexical search over Markdown folders keeps the knowledge base inspectable and easy to replace.',
      },
      {
        title: 'Capability registry',
        text: 'Add a tool entry and a handler, sync it to the agent, and use it from the client.',
      },
      {
        title: 'Next.js plus optional Python',
        text: 'A Next.js 16 and React 19 interface with an optional FastAPI backend for extra capabilities.',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'ElevenLabs Agents', 'FastAPI', 'Three.js', 'Tailwind CSS', 'Base UI'],
    note: 'The repository marks the original live demo as deprecated; the code remains available on GitHub.',
  },
  {
    slug: 'quick-capture',
    name: 'Quick Capture',
    tagline: 'Speak naturally. Watch your words appear live.',
    description:
      'A standalone voice capture app with live streaming transcription, clipboard copy, optional AI cleanup, and shared SQLite history.',
    category: 'Voice & video',
    language: 'Python',
    repo: 'https://github.com/slubbles/quick-capture',
    order: 5,
    tags: ['FastAPI', 'ElevenLabs Scribe', 'SQLite', 'DeepSeek'],
    icon: 'wave',
    overview: [
      'Quick Capture is a one-tap voice capture tool. Record in the browser, watch the transcript stream in live, then stop and have the text copied straight to the clipboard.',
      'A short-lived, single-use token is minted on the server so the ElevenLabs API key never reaches the browser. Optional Organize sends the text, not audio, to DeepSeek for cleanup.',
    ],
    highlights: [
      {
        title: 'Live transcript',
        text: 'ElevenLabs Scribe realtime streams partial and final text over a WebSocket while you speak.',
      },
      {
        title: 'Autosave and clipboard',
        text: 'Transcripts autosave during recording, survive a tab close, and copy to the clipboard when you stop.',
      },
      {
        title: 'Optional cleanup',
        text: 'An Organize button sends text to DeepSeek for a cleaned-up version.',
      },
      {
        title: 'Shared history',
        text: 'Captures are stored in SQLite and listed on a history page. It is built as a shared, open tool, not private note storage.',
      },
      {
        title: 'Hardened deployment',
        text: 'FastAPI app bound to localhost, nginx TLS and rate limits, and docs disabled by default.',
      },
    ],
    stack: ['Python', 'FastAPI', 'Uvicorn', 'ElevenLabs Scribe', 'DeepSeek', 'SQLite', 'nginx', 'systemd'],
    note: 'The repository marks the original live demo as deprecated; the code remains available on GitHub.',
  },
  {
    slug: 'solana-escrow-smart-contract',
    name: 'Solana Escrow',
    tagline: 'Escrow and multi-round token sale contracts on Solana.',
    description:
      'Anchor smart contracts for escrowed token sales and a multi-project presale platform, deployed on Solana Devnet.',
    category: 'Web3',
    language: 'Rust',
    repo: 'https://github.com/slubbles/solana-escrow-smart-contract',
    order: 6,
    tags: ['Solana', 'Rust', 'Anchor', 'Escrow'],
    icon: 'shield',
    overview: [
      'A pair of Anchor programs for running token sales with escrow protection: a focused single-sale escrow contract and a larger multi-project presale platform.',
      'Both programs are deployed on Solana Devnet. The design uses program-derived accounts for isolation, explicit validation, and pause controls for emergencies.',
    ],
    highlights: [
      {
        title: 'Basic escrow program',
        text: 'Single token sale with time controls, purchase limits, platform fees, and escrow-backed settlement.',
      },
      {
        title: 'Multi-project presale',
        text: 'Project lifecycle management, seed/private/public rounds, per-project vaults, and a platform treasury.',
      },
      {
        title: 'Safety controls',
        text: 'PDA-based isolation, 25+ error codes, overflow protection, and pause and resume controls.',
      },
      {
        title: 'Devnet deployment',
        text: 'Both programs are live on Solana Devnet, with TypeScript and Mocha tests in the repo.',
      },
    ],
    stack: ['Rust', 'Anchor 0.31', 'Solana', 'TypeScript', 'Mocha / Chai'],
    note: 'The README reports 7 of 7 contract tests passing on Solana Devnet.',
  },
  {
    slug: 'stripe-integration',
    name: 'Stripe Payments',
    tagline: 'A full-stack checkout flow with real Stripe Payment Intents.',
    description:
      'React checkout and Node/Express backend that process payments through Stripe Payment Intents with webhook handling.',
    category: 'Full-stack',
    language: 'JavaScript',
    repo: 'https://github.com/slubbles/stripe-integration',
    order: 7,
    tags: ['Stripe', 'React', 'Express', 'Webhooks'],
    icon: 'card',
    overview: [
      'A complete payment flow with a React frontend and a Node.js and Express backend. It uses the Payment Intents API rather than the deprecated Charges API.',
      'Card details go through Stripe Elements and never touch the app server. Secret keys stay on the backend and are read from environment variables.',
    ],
    highlights: [
      {
        title: 'Payment Intents API',
        text: 'SCA-ready payment flow with server-side confirmation and clear success and error states.',
      },
      {
        title: 'Stripe Elements checkout',
        text: 'A product selection and checkout UI that keeps card data inside Stripe iframes.',
      },
      {
        title: 'Webhook handling',
        text: 'Server-side event handling for payment confirmations, with idempotency and deduplication.',
      },
      {
        title: 'Environment-aware setup',
        text: 'Separate frontend and backend apps with key handling designed for local and deployed environments.',
      },
    ],
    stack: ['React', 'Node.js', 'Express', 'Stripe API', 'Stripe Elements', 'Webhooks', 'Tailwind CSS'],
  },
  {
    slug: 'snippet-manager',
    name: 'Snip Labs',
    tagline: 'A personal knowledge base for snippets, links, and notes.',
    description:
      'A full-stack snippet manager with folders, URL metadata fetching, syntax highlighting for 17 languages, and per-user auth.',
    category: 'Full-stack',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/snippet-manager',
    order: 8,
    tags: ['Next.js', 'Prisma', 'Neon', 'Better Auth'],
    icon: 'book',
    overview: [
      'Snip Labs is a personal knowledge base for saving code snippets, links, and notes. Items live in folders and can be searched, edited, copied, and filtered in real time.',
      'It uses Next.js 16 with Prisma and Neon PostgreSQL, and Better Auth for email and password sessions with per-user data isolation.',
    ],
    highlights: [
      {
        title: 'Folders and snippets',
        text: 'Create, rename, and delete folders, and manage snippets with titles, content, URLs, languages, and folder assignment.',
      },
      {
        title: 'URL auto-fetch',
        text: 'Server-side title extraction with Cheerio turns a pasted link into a useful snippet.',
      },
      {
        title: 'Syntax highlighting',
        text: 'highlight.js covers 17 languages, with copy-to-clipboard on every snippet card.',
      },
      {
        title: 'Fast client-side search',
        text: 'Real-time filtering across snippets, plus Ctrl+K to focus search and Escape to close dialogs.',
      },
      {
        title: 'Profiles and themes',
        text: 'Inline name editing, stats, password change, account deletion, and a persistent light/dark theme.',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Prisma', 'Neon PostgreSQL', 'Better Auth', 'Cheerio', 'highlight.js'],
  },
  {
    slug: 'task-flow',
    name: 'TaskFlow',
    tagline: 'Task and project management with real-time collaboration.',
    description:
      'An enterprise-style task management platform with projects, roles, JWT auth, OAuth, and a PostgreSQL backend.',
    category: 'Full-stack',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/task-flow',
    order: 9,
    tags: ['Next.js', 'Express', 'PostgreSQL', 'Prisma'],
    icon: 'check',
    overview: [
      'TaskFlow is a full-stack task and project management system. It combines a Next.js 16 and React 19 frontend with an Express, Prisma, and PostgreSQL backend.',
      'The feature set covers authentication, role-based access, projects, tasks, comments, notifications, and team collaboration.',
    ],
    highlights: [
      {
        title: 'Authentication and roles',
        text: 'JWT access and refresh tokens, GitHub OAuth, email verification, password reset, and admin, manager, and member roles.',
      },
      {
        title: 'Projects and tasks',
        text: 'Project statuses, ownership and permissions, task CRUD, assignment, priorities, due dates, and comments.',
      },
      {
        title: 'Production-minded backend',
        text: 'Helmet, CORS, rate limiting, structured logging, Prisma migrations, and Jest and Supertest coverage.',
      },
      {
        title: 'Container-ready',
        text: 'Docker Compose for the app and PostgreSQL, with GitHub Actions and a responsive shadcn/ui interface.',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'JWT', 'Docker', 'Jest'],
  },
  {
    slug: 'p2p-system',
    name: 'P2P Marketplace',
    tagline: 'A white-label peer-to-peer marketplace framework.',
    description:
      'A Binance P2P-inspired marketplace framework for physical goods, with wallet auth, offers, orders, reputation, and escrow concepts.',
    category: 'Web3',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/p2p-system',
    order: 10,
    tags: ['Next.js', 'WalletConnect', 'wagmi', 'Marketplace'],
    icon: 'grid',
    overview: [
      'A white-label P2P marketplace framework that takes the offer-and-order model of Binance P2P and applies it to physical goods: rice, chickens, electronics, textiles, or anything else.',
      'The repository describes it as a technical demonstration that is about 75 percent complete, with working authentication, onboarding, and marketplace browsing.',
    ],
    highlights: [
      {
        title: 'Wallet authentication',
        text: 'WalletConnect v2 and wagmi support across hundreds of wallets.',
      },
      {
        title: 'Offer and order model',
        text: 'Post offers, create orders, and track status with auto-cancel rules.',
      },
      {
        title: 'Reputation and escrow',
        text: 'On-chain reputation concepts and trustless escrow architecture, with support for bank transfer, crypto, and cash on delivery.',
      },
      {
        title: 'Industry templates',
        text: 'Templates for several physical-goods categories, built as a forkable framework.',
      },
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'WalletConnect', 'wagmi', 'Netlify'],
    note: 'The README marks this as a technical demonstration at roughly 75 percent completion.',
  },
  {
    slug: 'odv',
    name: 'One Dollar Ventures',
    tagline: '$1 crowdfunding for indie projects.',
    description:
      'A crowdfunding experiment where backers support a featured project with $1 and receive an NFT, built on SOON and Solana tooling.',
    category: 'Web3',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/odv',
    order: 11,
    tags: ['Next.js', 'Solana', 'Metaplex', 'Supabase'],
    icon: 'coin',
    overview: [
      'One Dollar Ventures is a daily spotlight for indie projects. Backers support the featured project with exactly one dollar and receive a backer NFT as proof they were early.',
      'The app explores milestone-based funding: creators unlock support as they ship, while the queue is ordered by support.',
    ],
    highlights: [
      {
        title: 'One project, one dollar',
        text: 'A focused daily spotlight keeps attention on one project at a time.',
      },
      {
        title: 'Backer NFTs',
        text: 'Metaplex NFTs serve as proof of early support, with portfolio tracking for backers.',
      },
      {
        title: 'Milestone funding',
        text: 'Creators unlock funds by shipping milestones, with a fair queue for new projects.',
      },
      {
        title: 'SVM tooling',
        text: 'Built on SOON Network testnet with Solana-compatible tooling, USDC payments, Supabase, and Next.js.',
      },
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase', 'SOON Network', 'Solana', 'Metaplex', 'USDC', 'Tailwind CSS', 'shadcn/ui'],
    note: 'The README describes this as a SOON Network testnet project.',
  },
  {
    slug: 'custom-escrow-frontend',
    name: 'Token Sale Platform',
    tagline: 'Launch multi-round token sales with vesting and escrow.',
    description:
      'Frontend for launching seed, private, and public token sales with escrow protection, vesting schedules, and portfolio tracking.',
    category: 'Web3',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/custom-escrow-frontend',
    order: 12,
    tags: ['Next.js', 'Solana', 'Anchor', 'WalletConnect'],
    icon: 'rocket',
    overview: [
      'A frontend for launching and investing in tiered token sales on Solana. Projects configure sale rounds, vesting, and whitelists; investors browse sales and track allocations in a portfolio.',
      'It pairs with the Anchor escrow programs in the Solana Escrow repository.',
    ],
    highlights: [
      {
        title: 'Multi-tier sales',
        text: 'Seed, private, and public rounds with their own price, allocation, limits, and timing.',
      },
      {
        title: 'Escrow and vesting',
        text: 'Funds stay in escrow until sale conditions are met, with cliff and linear vesting schedules.',
      },
      {
        title: 'Creator dashboard',
        text: 'Create projects, configure rounds, submit for approval, and monitor buyers and funds raised.',
      },
      {
        title: 'Investor portfolio',
        text: 'Track investments, vesting progress, claimable tokens, P&L, and transaction history.',
      },
    ],
    stack: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Anchor', 'Solana web3.js', 'WalletConnect', 'TanStack Query', 'shadcn/ui'],
  },
  {
    slug: 'video-watcher-helper',
    name: 'Video Watcher',
    tagline: 'Motion-quality analysis for rendered video.',
    description:
      'A local CLI and MCP server that measures cuts, pacing, holds, flow, and judder in a video render, so a model can judge taste.',
    category: 'Voice & video',
    language: 'Python',
    repo: 'https://github.com/slubbles/video-watcher-helper',
    order: 13,
    tags: ['Python', 'MCP', 'Video', 'CLI'],
    icon: 'terminal',
    overview: [
      'Video Watcher is a local motion-quality analyzer for video renders. The machine measures structure and pacing; a model can then judge the taste.',
      'It runs as a CLI that outputs JSON, a Markdown table, and an annotated contact sheet, or as an MCP server exposing an analyze_video tool.',
    ],
    highlights: [
      {
        title: 'Cuts and pacing',
        text: 'Clusters scene cuts and merges micro-segments into readable sections.',
      },
      {
        title: 'Per-segment motion',
        text: 'Classifies segments as moving, low-motion, or static hold, with mean optical flow.',
      },
      {
        title: 'Anomaly checks',
        text: 'Flags frozen-frame runs, judder proxies, and luminance or contrast issues.',
      },
      {
        title: 'CLI and MCP',
        text: 'Drop it into a render pipeline or expose it to an agent as a tool.',
      },
    ],
    stack: ['Python', 'MCP', 'Video analysis', 'CLI'],
  },
  {
    slug: 'about-me',
    name: 'Portfolio v1',
    tagline: 'The previous personal portfolio.',
    description:
      'The first personal portfolio: a one-page scrolling site with project detail pages, animations, and a contact flow.',
    category: 'Full-stack',
    language: 'TypeScript',
    repo: 'https://github.com/slubbles/about-me',
    order: 14,
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'shadcn/ui'],
    icon: 'user',
    overview: [
      'The first version of this portfolio, kept public as a snapshot of an earlier build. It is a one-page scrolling homepage with individual project pages and a contact flow.',
      'This site replaces it with a docs-style layout, current projects, and a static export that can run on Cloudflare.',
    ],
    highlights: [
      {
        title: 'One-page scrolling home',
        text: 'Animated sections for projects, work, and stack.',
      },
      {
        title: 'Project detail pages',
        text: 'Separate pages for each project with highlights and tech stack.',
      },
      {
        title: 'Motion and UI',
        text: 'Built with Next.js 16, Tailwind CSS v4, shadcn/ui, and Framer Motion.',
      },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'shadcn/ui', 'Framer Motion', 'Vercel'],
  },
  {
    slug: 'slubbles',
    name: 'GitHub Profile Config',
    tagline: 'The repository behind the GitHub profile.',
    description:
      'The public profile configuration repository for the slubbles GitHub account.',
    category: 'Other',
    language: 'Config',
    repo: 'https://github.com/slubbles/slubbles',
    order: 15,
    tags: ['GitHub', 'Profile'],
    icon: 'file',
    overview: [
      'The special repository that controls the public GitHub profile for slubbles. It is mostly configuration and metadata rather than application code.',
      'The profile itself is the best place to see the pinned repositories and current public activity.',
    ],
    highlights: [
      {
        title: 'Profile metadata',
        text: 'Configuration for the slubbles GitHub profile.',
      },
      {
        title: 'Pinned work',
        text: 'Points visitors toward Sentience, Explanimate, Voice Agent, Video Watcher, Stripe Payments, and Solana Escrow.',
      },
    ],
    stack: ['GitHub'],
  },
];

export const projectBySlug = new Map(projects.map((project) => [project.slug, project]));

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);

export const homeMoreProjects = [
  'voice-agent',
  'quick-capture',
  'stripe-integration',
  'solana-escrow-smart-contract',
  'snippet-manager',
  'task-flow',
]
  .map((slug) => projectBySlug.get(slug))
  .filter((project): project is Project => Boolean(project));

export function getProject(slug: string): Project {
  const project = projectBySlug.get(slug);
  if (!project) {
    throw new Error(`Unknown project: ${slug}`);
  }
  return project;
}
