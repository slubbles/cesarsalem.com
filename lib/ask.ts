import { site } from './site';

export interface AskLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AskAnswer {
  text: string;
  links: AskLink[];
}

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  phrases: RegExp[];
  answer: string;
  links: AskLink[];
}

const entries: KnowledgeEntry[] = [
  {
    id: 'sentience',
    keywords: ['sentience', 'memory', 'mcp', 'session log', 'savant', 'subq', 'hands', 'browser hands', 'desktop hands', 'recall'],
    phrases: [/what is sentience/i, /how does sentience/i, /agent memory/i],
    answer:
      'Sentience is an MCP server that gives coding agents a memory of the whole session, plus voice, screen, and hands. It keeps an append-only JSONL log, sends the full log to SubQ Savant for cited recall, and exposes 16 tools for memory, browser control through Playwright, and Windows desktop control.',
    links: [
      { label: 'Sentience project', href: '/work/sentience/' },
      { label: 'Sentience on GitHub', href: 'https://github.com/slubbles/sentience', external: true },
    ],
  },
  {
    id: 'explanimate',
    keywords: ['explanimate', 'whiteboard', 'video', 'explainer', 'meta', 'muse', 'tldraw', 'excalidraw', 'repo video'],
    phrases: [/what is explanimate/i, /how does explanimate/i, /whiteboard video/i],
    answer:
      'Explanimate turns a GitHub repo, article, X post, or plain topic into a short narrated whiteboard video. Meta Muse models plan the explanation and check each box against the source. It supports Short, Deep, and Anatomy formats, tap-a-box deep dives, tldraw and Excalidraw exports, and an MCP server for coding agents.',
    links: [
      { label: 'Explanimate project', href: '/work/explanimate/' },
      { label: 'Explanimate on GitHub', href: 'https://github.com/slubbles/explanimate', external: true },
    ],
  },
  {
    id: 'snarbles',
    keywords: ['snarbles', 'token', 'tokens', 'algorand', 'pera', 'no-code', 'token creation', 'crypto'],
    phrases: [/what is snarbles/i, /token creation/i, /no-code token/i],
    answer:
      'Snarbles is a no-code token creation platform for Algorand and Solana. It includes a guided token builder, portfolio analytics, verification and trust signals, wallet flows with Pera Wallet and Solana adapters, and a payment and credit system. The live site is snarbles.xyz.',
    links: [
      { label: 'Snarbles project', href: '/work/snarbles/' },
      { label: 'Visit snarbles.xyz', href: 'https://snarbles.xyz/', external: true },
    ],
  },
  {
    id: 'voice-agent',
    keywords: ['voice agent', 'voice-agent', 'voice rag', 'elevenlabs', 'knowledge folder', 'talk or type'],
    phrases: [/what is voice agent/i, /voice agent/i],
    answer:
      'Voice Agent is a voice RAG pipeline. You can talk or type, and it answers from a knowledge folder of Markdown docs. ElevenLabs Agents handle speech-to-text, barge-in, and text-to-speech, while extra tools plug in through a capability registry. It is built to be forked: swap the docs and deploy.',
    links: [
      { label: 'Voice Agent project', href: '/work/voice-agent/' },
      { label: 'Voice Agent on GitHub', href: 'https://github.com/slubbles/voice-agent', external: true },
    ],
  },
  {
    id: 'quick-capture',
    keywords: ['quick capture', 'quick-capture', 'transcript', 'transcription', 'scribe', 'dictation', 'clipboard', 'capture'],
    phrases: [/what is quick capture/i, /live transcript/i],
    answer:
      'Quick Capture is a one-tap voice capture app. It streams live transcription with ElevenLabs Scribe realtime, autosaves while recording, copies the finished text to the clipboard, and keeps a shared SQLite history. An optional Organize button sends the text to DeepSeek for cleanup.',
    links: [
      { label: 'Quick Capture project', href: '/work/quick-capture/' },
      { label: 'Quick Capture on GitHub', href: 'https://github.com/slubbles/quick-capture', external: true },
    ],
  },
  {
    id: 'stack',
    keywords: ['stack', 'tech', 'technology', 'tools', 'languages', 'framework', 'skills', 'next.js', 'react', 'typescript', 'python', 'rust', 'postgres', 'prisma'],
    phrases: [/what.*stack/i, /what.*tech/i, /what.*tools/i, /what languages/i, /what does cesar use/i],
    answer:
      "Cesar works mainly in TypeScript with Next.js and React, plus Python, Rust, and Node.js. The stack includes MCP and agent tooling, ElevenLabs and Meta Muse models, Postgres with Prisma or Supabase, FastAPI, Stripe, Solana with Anchor, and Algorand. He also builds with coding agents such as OpenCode, Codex, and Hermes Agent.",
    links: [
      { label: 'Stack & tools', href: '/stack/' },
      { label: 'All projects', href: '/work/' },
    ],
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'reach', 'hire', 'work with', 'talk', 'message', 'linkedin', 'twitter', 'x', 'github', 'available', 'freelance', 'calendly', 'book', 'call', 'meeting', 'schedule'],
    phrases: [/how.*contact/i, /how.*reach/i, /work with cesar/i, /hire cesar/i, /is cesar available/i, /book.*call/i, /schedule.*call/i],
    answer:
      'The direct routes are email at idderfsalem98@gmail.com, X at @idderfsalem, GitHub at slubbles, and LinkedIn at idderfsalem. You can also book a 30-minute call at calendly.com/idderfsalem/30min. For project questions, GitHub or email is usually best.',
    links: [
      { label: 'Contact page', href: '/contact/' },
      { label: 'Book a 30-min call', href: site.calendly, external: true },
      { label: 'Email Cesar', href: `mailto:${site.email}`, external: true },
      { label: 'X / Twitter', href: site.x, external: true },
    ],
  },
  {
    id: 'web3',
    keywords: ['web3', 'solana', 'anchor', 'escrow', 'algorand', 'blockchain', 'smart contract', 'wallet', 'staking', 'presale', 'token sale', 'vesting', 'p2p', 'odv'],
    phrases: [/web3 work/i, /smart contracts?/i, /solana work/i, /token sale/i, /what.*web3/i],
    answer:
      "Cesar's Web3 work includes Snarbles, Anchor escrow and multi-round token-sale contracts deployed on Solana Devnet, a token sale frontend with vesting and portfolio tracking, a white-label P2P marketplace framework, and One Dollar Ventures, a $1 crowdfunding experiment on SOON and Solana tooling.",
    links: [
      { label: 'Solana Escrow', href: '/work/solana-escrow-smart-contract/' },
      { label: 'Snarbles', href: '/work/snarbles/' },
      { label: 'Web3 stack', href: '/stack/#web3' },
    ],
  },
  {
    id: 'payments',
    keywords: ['stripe', 'payment', 'payments', 'checkout', 'webhook', 'billing'],
    phrases: [/stripe/i, /payment/i, /checkout/i],
    answer:
      'The Stripe Payments project is a full-stack checkout flow using Stripe Payment Intents, Stripe Elements, and webhook handling with idempotency. Secret keys stay on the Node and Express backend, and card data stays inside Stripe iframes.',
    links: [
      { label: 'Stripe Payments project', href: '/work/stripe-integration/' },
      { label: 'Stripe Payments on GitHub', href: 'https://github.com/slubbles/stripe-integration', external: true },
    ],
  },
  {
    id: 'video-watcher',
    keywords: ['video watcher', 'video-watcher', 'motion', 'judder', 'frozen frame', 'render quality', 'analyzer', 'analyzer'],
    phrases: [/what is video watcher/i, /motion quality/i],
    answer:
      'Video Watcher is a local motion-quality analyzer for video renders. It measures scene cuts, per-segment motion, frozen-frame runs, judder proxies, and luminance, then outputs JSON, a Markdown table, and an annotated contact sheet. It also runs as an MCP server.',
    links: [
      { label: 'Video Watcher project', href: '/work/video-watcher-helper/' },
      { label: 'Video Watcher on GitHub', href: 'https://github.com/slubbles/video-watcher-helper', external: true },
    ],
  },
  {
    id: 'now',
    keywords: ['now', 'currently', 'current', 'focus', 'focused', 'working on', 'next', 'building'],
    phrases: [/what.*now/i, /what.*working on/i, /current focus/i],
    answer:
      'Cesar is focused on Sentience and agent tooling, and follows work in long-context memory, voice interfaces, AI video, developer tools, and security. The Now page has the short version, and GitHub shows what ships next.',
    links: [
      { label: 'Now', href: '/now/' },
      { label: 'GitHub', href: site.github, external: true },
    ],
  },
  {
    id: 'about',
    keywords: ['who', 'about', 'cesar', 'background', 'bio', 'where', 'location', 'philippines', 'name', 'idderf'],
    phrases: [/who is cesar/i, /about cesar/i, /where.*based/i, /what does cesar do/i, /what does cesar build/i],
    answer:
      'Cesar Salem is a Full Stack AI Developer based in the Philippines. He builds AI agents, voice and video tools, and full-stack products, with a foundation in Web3 and payments. His public work includes Sentience, Explanimate, Snarbles, Voice Agent, Quick Capture, Solana Escrow, and Stripe Payments.',
    links: [
      { label: 'About Cesar', href: '/about/' },
      { label: 'Selected work', href: '/work/' },
    ],
  },
  {
    id: 'open-source',
    keywords: ['repos', 'repositories', 'projects', 'open source', 'github', 'portfolio', 'built'],
    phrases: [/what.*built/i, /what.*projects/i, /github/i, /open source/i],
    answer:
      'Cesar has 15 public repositories on GitHub. The featured three are Sentience, Explanimate, and Snarbles. The Work page indexes all of them, with detail pages for every project.',
    links: [
      { label: 'All projects', href: '/work/' },
      { label: 'GitHub profile', href: site.github, external: true },
    ],
  },
  {
    id: 'this-site',
    keywords: ['this site', 'website', 'portfolio site', 'built with', 'nextjs', 'next.js', 'cloudflare', 'design'],
    phrases: [/how.*this site/i, /what.*this site/i, /this website/i],
    answer:
      'This portfolio is a static Next.js app styled like a docs site: a fixed sidebar, top tabs, a dark reading column, and a local quick-answers lookup that matches keywords against a fixed file. It builds to static files for Cloudflare and has no database, tracking, or paid API behind it.',
    links: [
      { label: 'Stack & tools', href: '/stack/' },
      { label: 'GitHub', href: site.github, external: true },
    ],
  },
];

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreEntry(entry: KnowledgeEntry, question: string): number {
  let score = 0;
  for (const phrase of entry.phrases) {
    if (phrase.test(question)) score += 8;
  }
  for (const keyword of entry.keywords) {
    if (keyword.includes(' ') || keyword.includes('-')) {
      if (question.includes(keyword)) score += 5;
    } else if (new RegExp(`\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(question)) {
      score += 2;
    }
  }
  return score;
}

export function answerQuestion(rawQuestion: string): AskAnswer | null {
  const question = normalize(rawQuestion);
  if (!question) return null;

  let best: KnowledgeEntry | null = null;
  let bestScore = 0;
  for (const entry of entries) {
    const score = scoreEntry(entry, question);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }

  if (!best || bestScore < 2) {
    return {
      text: "No match in the quick answers. Try Sentience, Explanimate, Snarbles, Cesar's stack, or how to get in touch.",
      links: [
        { label: 'All projects', href: '/work/' },
        { label: 'Contact', href: '/contact/' },
      ],
    };
  }

  return { text: best.answer, links: best.links };
}
