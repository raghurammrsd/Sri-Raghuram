import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import { PERSONAL_INFO } from '@/data/portfolioData'

const DEMO_PROPS: EliasProps = {
  brand: { name: 'RAGHURAM.', href: '#top' },
  navLinks: {
    left: [
      { label: 'About', href: '#about', active: true },
      { label: 'Services', href: '#services' },
    ],
    right: [
      { label: 'Projects', href: '#projects' },
      { label: 'Resume', href: PERSONAL_INFO.resumePdf },
    ],
  },
  navCta: { label: 'Contact', href: '#contact' },
  navStatus: { label: 'Available', detail: 'AI Systems Architect' },
  name: { first: 'From Ideas', last: 'To Impact' },
  intro: {
    roles: ['AI Engineer', 'Systems Builder'],
    headline: ['Deterministic tools,', 'built for scale.'],
    description:
      'Architecting local-first repository intelligence, MCP servers, and 600+ source AsyncIO data pipelines.',
  },
  portrait: {
    src: '/raghuram-portrait-nobg.png',
    alt: 'Mohan Sri Raghuram',
    width: 1072,
    height: 1336,
  },
  books: [
    {
      label: 'Published Package',
      title: 'CodeGraph Engine',
      coverLines: ['Code', 'Graph', 'MCP'],
      topics: ['Python AST', 'SQLite', 'PyPI v3.0.1'],
      art: 'sunrise',
      colors: { cover: '#f8dccb', type: '#171412', spine: '#ff4829' },
      chapter: 'Architecture 01',
      chapterTitle: 'Ground Truth Over Guesswork',
      text: 'Resolves symbols, callers, API routes, and ORM models in under 4.2ms using deterministic Python ASTs.',
    },
    {
      label: 'Production Pipeline',
      title: 'Graph-One 600+',
      coverLines: ['Graph', 'One', '600+'],
      topics: ['AsyncIO', 'Crawl4AI', 'PostgreSQL'],
      art: 'lamp',
      colors: { cover: '#d3e3d2', type: '#171412', spine: '#8fb59a' },
      chapter: 'Pipeline 02',
      chapterTitle: '64 Concurrent Coroutines',
      text: 'Ingests, validates, and structures technical feeds from 600+ disparate sources with zero crash downtime.',
    },
    {
      label: 'Compiler Platform',
      title: 'AI App Compiler',
      coverLines: ['AI App', 'Compiler'],
      topics: ['FastAPI', 'Pydantic v2', 'RBAC'],
      art: 'path',
      colors: { cover: '#e2daf0', type: '#171412', spine: '#b4a6d8' },
      chapter: 'Workbench 03',
      chapterTitle: 'Zero Runtime Drift',
      text: 'Transforms natural language specs into validated multi-tier software blueprints with cross-layer checks.',
    },
    {
      label: 'Hyperlocal AI',
      title: 'DUNDOO',
      coverLines: ['DUNDOO', 'Spatial', 'Voice'],
      topics: ['Flask', 'Geospatial', 'Voice AI'],
      art: 'days',
      colors: { cover: '#d3e6f1', type: '#171412', spine: '#ff9f80' },
      chapter: 'Commerce 04',
      chapterTitle: 'Local Discovery at Scale',
      text: 'Connects customers with nearby merchants via map-based navigation and multilingual voice search.',
    },
  ],
  bookCard: {
    href: '#projects',
    open: 'Open',
    close: 'Close and show the next project',
    folio: '01',
  },
  letter: {
    eyebrow: 'Engineering Note',
    greeting: 'Dear tomorrow,',
    stamp: 'Verified',
    postmark: 'SHIPPED',
    seal: 'R',
    sealing: 'Sealing for',
    counter: 'Note',
    messages: [
      'Code should never guess when the AST already knows the exact line.',
      'Build local-first tools that resolve in milliseconds, not round-trips.',
      'Enforce strict schemas at every boundary so production never drifts.',
    ],
  },
  socialLinks: [
    { label: 'GitHub', href: PERSONAL_INFO.github },
    { label: 'LinkedIn', href: PERSONAL_INFO.linkedin },
    { label: 'PyPI', href: 'https://pypi.org/project/codegraph-engine/3.0.1/' },
  ],
  splash: {
    drawAt: 0.05,
    drawDuration: 0.55,
    floodAt: 0.45,
    floodDuration: 0.45,
    openAt: 0.95,
    openDuration: 0.65,
    fontTimeout: 0.4,
  },
  motion: {
    letterStagger: 0.045,
    delays: {
      nav: 0,
      first: 0.06,
      last: 0.16,
      portrait: 0.24,
      book: 0.36,
      pad: 0.44,
      intro: 0.52,
      socials: 0.72,
    },
    spotlight: {
      radius: 135,
      readyAfter: 1.0,
    },
  },
}

export function EliasDemo() {
  return <Elias {...DEMO_PROPS} />
}

export default EliasDemo
