import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_INFO, EDUCATION_DATA } from './data/portfolioData';
import { Toast } from './components/Toast';
import { FileDown, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './components/Icons';
import { EliasDemo } from '@/components/ui/elias-demo';
import { ProjectsBook } from '@/components/ui/projects-book';

const ABOUT_TEXT =
  "With hands-on engineering experience at The AI Signal and One Atlas, I focus on deterministic developer tools, local-first repository intelligence, and high-concurrency data systems. Let’s build something incredible together!";

const SERVICES = [
  {
    number: '01',
    name: 'Repository Intelligence & MCP',
    description:
      'Deterministic Python AST static analysis, incremental SQLite indexing, and evidence-backed MCP servers (codegraph-engine on PyPI) resolving symbols in under 4.2ms.',
  },
  {
    number: '02',
    name: 'High-Concurrency Data Pipelines',
    description:
      'AsyncIO and Crawl4AI ingestion engines scaling to 600+ technical sources with exponential backoff, schema conformance filters, and batched PostgreSQL upserts.',
  },
  {
    number: '03',
    name: 'Multi-Model LLM Orchestration',
    description:
      'Sub-second Groq entity classification paired with Gemini deep synthesis, enforced by strict Pydantic v2 JSON schemas for 99.4% parseable accuracy.',
  },
  {
    number: '04',
    name: 'Deterministic System Compilers',
    description:
      'Multi-stage architecture pipelines converting natural language specifications into validated FastAPI routers, database schemas, and RBAC models with zero drift.',
  },
  {
    number: '05',
    name: 'Full-Stack AI & Spatial Products',
    description:
      'Production FastAPI and Flask backends, geospatial merchant discovery with multilingual voice search (DUNDOO), and adaptive LLM evaluation (RealMockAI).',
  },
];

const MARQUEE_ROW_1 = [
  { tag: 'PYPI v3.0.1', title: 'CodeGraph MCP', metric: '< 4.2ms AST', detail: 'Deterministic symbol & route graph' },
  { tag: 'CLOUDFLARE', title: 'Orriv. AI Builder', metric: 'Sucrase TSX', detail: 'In-browser compiler & WCAG studio' },
  { tag: 'ONE ATLAS', title: 'Graph-One Pipeline', metric: '600+ Sources', detail: '64 concurrent AsyncIO coroutines' },
  { tag: 'COMPILER', title: 'AI App Compiler', metric: 'Pydantic v2', detail: 'Cross-layer RBAC & DB validation' },
  { tag: 'COMMERCE', title: 'DUNDOO Platform', metric: 'Voice + Geo', detail: 'Multilingual hyperlocal search' },
  { tag: 'LLM EVAL', title: 'RealMockAI', metric: 'Adaptive AI', detail: 'Real-time rubric interview engine' },
  { tag: 'LIVE PROD', title: 'Frontier Atlas', metric: '38ms P99 RAG', detail: 'Hybrid Graph + Vector retrieval' },
];

const MARQUEE_ROW_2 = [
  { tag: 'ORCHESTRATION', title: 'Groq + Gemini Router', metric: '99.4% Schema', detail: 'Sub-second entity resolution' },
  { tag: 'STORAGE', title: 'PostgreSQL + SQLite', metric: 'ACID Ledger', detail: 'Incremental local AST cache' },
  { tag: 'EXTRACTION', title: 'Crawl4AI Pool', metric: '0 Crash Drift', detail: 'Dead-letter queues & auto-retry' },
  { tag: 'ACADEMIC', title: 'Parul University', metric: '8.21 / 10.0', detail: 'B.Tech CSE (Artificial Intelligence)' },
  { tag: 'API LAYER', title: 'FastAPI + Flask', metric: 'Async Runtime', detail: 'Typed contracts & OpenAPI specs' },
  { tag: 'CLI', title: 'pip install codegraph-engine', metric: 'MCP Ready', detail: 'Claude Desktop & Cursor native' },
];

export function App() {
  const magnetWrapRef = useRef<HTMLDivElement>(null);
  const magnetInnerRef = useRef<HTMLDivElement>(null);
  const marqueeSectionRef = useRef<HTMLElement>(null);
  const marqueeRow1Ref = useRef<HTMLDivElement>(null);
  const marqueeRow2Ref = useRef<HTMLDivElement>(null);
  const aboutTextRef = useRef<HTMLParagraphElement>(null);

  const [toastMessage, setToastMessage] = useState('');
  const [toastSub, setToastSub] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [pipCopied, setPipCopied] = useState(false);

  const showToast = (msg: string, sub?: string) => {
    setToastMessage(msg);
    setToastSub(sub || '');
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setEmailCopied(true);
    showToast('COPIED TO CLIPBOARD', `${PERSONAL_INFO.email} is ready to paste.`);
    setTimeout(() => setEmailCopied(false), 3000);
  };

  const handleCopyPip = () => {
    navigator.clipboard.writeText('pip install codegraph-engine');
    setPipCopied(true);
    showToast('COMMAND COPIED', "Run 'pip install codegraph-engine' in your terminal.");
    setTimeout(() => setPipCopied(false), 2500);
  };

  // Fade-In Intersection Observer (exact template behavior)
  useEffect(() => {
    const els = document.querySelectorAll('.tpl-fade-in');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseInt(el.dataset.delay || '0', 10);
            setTimeout(() => {
              el.classList.add('tpl-visible');
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { rootMargin: '50px', threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll Listeners: rAF-throttled Marquee parallax, About character reveal, Project sticky card scaling
  useEffect(() => {
    let rafId = 0;
    const chars = aboutTextRef.current
      ? Array.from(aboutTextRef.current.querySelectorAll<HTMLElement>('.char-visible'))
      : [];

    const updateOnFrame = () => {
      rafId = 0;

      // 1. Marquee opposing horizontal drift
      if (marqueeSectionRef.current && marqueeRow1Ref.current && marqueeRow2Ref.current) {
        const rect = marqueeSectionRef.current.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrolled = window.scrollY - sectionTop + window.innerHeight;
        const offset = scrolled * 0.3;
        marqueeRow1Ref.current.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
        marqueeRow2Ref.current.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
      }

      // 2. About character-by-character opacity scrub
      if (aboutTextRef.current && chars.length > 0) {
        const rect = aboutTextRef.current.getBoundingClientRect();
        const viewH = window.innerHeight;
        const start = viewH * 0.8;
        const end = viewH * 0.2;
        const totalHeight = rect.height + (start - end);
        const scrolled = start - rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / totalHeight));

        const total = chars.length;
        for (let i = 0; i < total; i++) {
          const charProgress = i / total;
          const charStart = Math.max(0, charProgress - 0.1);
          const charEnd = Math.min(1, charProgress + 0.05);
          let opacity: number;
          if (progress <= charStart) opacity = 0.2;
          else if (progress >= charEnd) opacity = 1;
          else opacity = 0.2 + (0.8 * (progress - charStart)) / (charEnd - charStart);
          chars[i].style.opacity = opacity.toFixed(2);
        }
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnFrame);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateOnFrame();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Magnetic Portrait Listener (exact template behavior)
  useEffect(() => {
    const MAGNET_PADDING = 150;
    const MAGNET_STRENGTH = 3;

    const handleMouseMove = (e: MouseEvent) => {
      if (!magnetWrapRef.current || !magnetInnerRef.current) return;
      const rect = magnetWrapRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < rect.width / 2 + MAGNET_PADDING && distY < rect.height / 2 + MAGNET_PADDING) {
        magnetInnerRef.current.style.transition = 'transform 0.3s ease-out';
        const x = (e.clientX - centerX) / MAGNET_STRENGTH;
        const y = (e.clientY - centerY) / MAGNET_STRENGTH;
        magnetInnerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      } else {
        magnetInnerRef.current.style.transition = 'transform 0.6s ease-in-out';
        magnetInnerRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        .tpl-fade-in {
          opacity: 0;
          transform: translateY(var(--fade-y, 30px)) translateX(var(--fade-x, 0px));
          transition: opacity 0.7s cubic-bezier(0.25, 0.1, 0.25, 1), transform 0.7s cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        .tpl-fade-in.tpl-visible {
          opacity: 1;
          transform: translateY(0) translateX(0);
        }
      `}</style>

      <main className="bg-[#0C0C0C] overflow-x-clip font-kanit">
        {/* ===== ELIAS EDITORIAL AUTHOR HERO ===== */}
        <EliasDemo />

        {/* ===== MARQUEE SECTION (2 Opposing Scroll-Driven Rows) ===== */}
        <section ref={marqueeSectionRef} className="w-full overflow-hidden pt-24 sm:pt-32 md:pt-40 pb-10 bg-[#0C0C0C]">
          <div className="flex flex-col gap-3">
            {/* Row 1 */}
            <div className="overflow-hidden w-full">
              <div
                ref={marqueeRow1Ref}
                className="flex gap-3 will-change-transform"
                style={{ transform: 'translateX(-200px)' }}
              >
                {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
                  <div
                    key={`r1-${idx}`}
                    className="shrink-0 w-[340px] sm:w-[420px] h-[220px] sm:h-[260px] rounded-2xl border border-[#D7E2EA]/15 bg-gradient-to-br from-[#16181d] via-[#0f1014] to-[#0C0C0C] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#BBCCD7]/70 px-3 py-1 rounded-full border border-[#D7E2EA]/15">
                        {item.tag}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#FF4B2B]" />
                    </div>
                    <div>
                      <div className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none mb-2">
                        {item.metric}
                      </div>
                      <div className="text-[#D7E2EA] text-lg font-semibold uppercase tracking-wide">
                        {item.title}
                      </div>
                      <div className="text-[#D7E2EA]/55 text-sm font-light mt-0.5">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 */}
            <div className="overflow-hidden w-full">
              <div
                ref={marqueeRow2Ref}
                className="flex gap-3 will-change-transform"
                style={{ transform: 'translateX(200px)' }}
              >
                {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
                  <div
                    key={`r2-${idx}`}
                    className="shrink-0 w-[340px] sm:w-[420px] h-[220px] sm:h-[260px] rounded-2xl border border-[#D7E2EA]/15 bg-gradient-to-br from-[#14151a] via-[#101116] to-[#0C0C0C] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#BBCCD7]/70 px-3 py-1 rounded-full border border-[#D7E2EA]/15">
                        {item.tag}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#EAD3B5]" />
                    </div>
                    <div>
                      <div className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none mb-2">
                        {item.metric}
                      </div>
                      <div className="text-[#D7E2EA] text-lg font-semibold uppercase tracking-wide">
                        {item.title}
                      </div>
                      <div className="text-[#D7E2EA]/55 text-sm font-light mt-0.5">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== ABOUT SECTION ===== */}
        <section id="about" className="min-h-screen flex flex-col items-center justify-center py-24 sm:py-28 px-5 sm:px-8 md:px-12 relative overflow-hidden">
          {/* Subtle Architectural Grid + Warm Ambient Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(234,211,181,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(234,211,181,0.08) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,75,43,0.10),transparent_60%)] pointer-events-none z-0" />

          <div className="flex flex-col items-center gap-12 sm:gap-16 max-w-[1120px] w-full relative z-10">
            <div className="flex flex-col items-center gap-6 sm:gap-8 w-full text-center">
              <div className="tpl-fade-in" style={{ '--fade-y': '20px' } as React.CSSProperties} data-delay="0">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4B2B] px-3.5 py-1.5 rounded-full border border-[#FF4B2B]/30 bg-[#FF4B2B]/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF4B2B]" />
                  Engineering Philosophy
                </span>
              </div>

              <div className="tpl-fade-in w-full" style={{ '--fade-y': '40px' } as React.CSSProperties} data-delay="50">
                <h2 className="hero-heading font-black uppercase leading-[0.85] tracking-[-0.02em] text-center w-full text-[clamp(3rem,11vw,144px)]">
                  About me
                </h2>
              </div>

              {/* Scroll-Scrubbed Character Opacity Reveal (word-grouped so words never break mid-word) */}
              <p
                ref={aboutTextRef}
                className="text-[#F5F2EB] font-medium text-center leading-[1.7] max-w-[680px] text-[clamp(1.05rem,2vw,1.35rem)]"
              >
                {ABOUT_TEXT.split(' ').map((word, wIdx, arr) => (
                  <React.Fragment key={wIdx}>
                    <span className="inline-block whitespace-nowrap">
                      {word.split('').map((char, cIdx) => (
                        <span key={cIdx} className="relative inline-block">
                          <span className="invisible font-medium">{char}</span>
                          <span
                            className="char-visible absolute inset-0 font-medium text-[#F5F2EB] transition-opacity duration-100"
                            style={{ opacity: 0.2 }}
                          >
                            {char}
                          </span>
                        </span>
                      ))}
                    </span>
                    {wIdx < arr.length - 1 ? ' ' : ''}
                  </React.Fragment>
                ))}
              </p>
            </div>

            {/* 3 Cohesive Editorial Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full">
              <div
                className="tpl-fade-in rounded-2xl border border-[#EAD3B5]/15 bg-[#121316]/90 p-6 flex flex-col justify-between gap-4 hover:border-[#FF4B2B]/50 transition-colors"
                style={{ '--fade-y': '24px' } as React.CSSProperties}
                data-delay="120"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#EAD3B5]/65">
                  <span>01 · EXPERIENCE</span>
                  <span className="text-[#FF4B2B]">PRODUCTION</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5F2EB] tracking-tight">
                    The AI Signal &amp; One Atlas
                  </h3>
                  <p className="mt-2 text-sm text-[#EAD3B5]/75 leading-relaxed">
                    AsyncIO + Crawl4AI pipelines ingesting 600+ sources and dual-LLM Groq/Gemini extraction at 99.4% schema accuracy.
                  </p>
                </div>
              </div>

              <div
                className="tpl-fade-in rounded-2xl border border-[#EAD3B5]/15 bg-[#121316]/90 p-6 flex flex-col justify-between gap-4 hover:border-[#FF4B2B]/50 transition-colors"
                style={{ '--fade-y': '24px' } as React.CSSProperties}
                data-delay="180"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#EAD3B5]/65">
                  <span>02 · OPEN SOURCE</span>
                  <span className="text-[#FF4B2B]">PYPI v3.0.1</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5F2EB] tracking-tight">
                    codegraph-engine &amp; Orriv.
                  </h3>
                  <p className="mt-2 text-sm text-[#EAD3B5]/75 leading-relaxed">
                    Deterministic Python AST + MCP symbol graph (&lt; 4.2ms queries) and in-browser AI app builder on Cloudflare Workers.
                  </p>
                </div>
              </div>

              <div
                className="tpl-fade-in rounded-2xl border border-[#EAD3B5]/15 bg-[#121316]/90 p-6 flex flex-col justify-between gap-4 hover:border-[#FF4B2B]/50 transition-colors"
                style={{ '--fade-y': '24px' } as React.CSSProperties}
                data-delay="240"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#EAD3B5]/65">
                  <span>03 · ACADEMIC</span>
                  <span className="text-[#FF4B2B]">{EDUCATION_DATA.cgpa} CGPA</span>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5F2EB] tracking-tight">
                    {EDUCATION_DATA.institution}
                  </h3>
                  <p className="mt-2 text-sm text-[#EAD3B5]/75 leading-relaxed">
                    {EDUCATION_DATA.degree} ({EDUCATION_DATA.period}). Focus on ML, algorithms, and compiler-backed tooling.
                  </p>
                </div>
              </div>
            </div>

            <div className="tpl-fade-in flex flex-wrap items-center justify-center gap-4" style={{ '--fade-y': '20px' } as React.CSSProperties} data-delay="300">
              <a href="#contact" className="contact-btn">
                Contact Me
              </a>
              <a
                href={PERSONAL_INFO.resumePdf}
                download="Mohan_Sri_Raghuram_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#EAD3B5]/35 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F2EB] hover:border-[#FF4B2B] hover:text-[#FF4B2B] transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>
        </section>

        {/* ===== SERVICES SECTION (Warm Archival Editorial Sheet) ===== */}
        <section
          id="services"
          className="relative flex flex-col py-20 px-5 sm:py-24 sm:px-8 md:py-32 md:px-10 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#F5F2EB] overflow-hidden"
          style={{
            backgroundImage: "url('/services-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-[#F5F2EB]/45 pointer-events-none" />
          <div className="relative z-10 tpl-fade-in" style={{ '--fade-y': '40px' } as React.CSSProperties} data-delay="0">
            <h2 className="font-black uppercase leading-[0.85] tracking-[-0.02em] text-center w-full mb-16 sm:mb-20 md:mb-28 text-[clamp(3rem,12vw,160px)] text-[#171412]">
              Services
            </h2>
          </div>

          <div className="relative z-10 flex flex-col w-full items-center">
            {SERVICES.map((service, i) => (
              <div
                key={service.number}
                className="tpl-fade-in flex flex-col items-center w-full max-w-[1024px]"
                style={{ '--fade-y': '30px' } as React.CSSProperties}
                data-delay={String(i * 100)}
              >
                {i > 0 && <div className="w-full border-t border-[#171412]/15" />}
                <div className="flex items-start gap-6 sm:gap-8 md:gap-10 py-8 sm:py-10 md:py-12 w-full">
                  <span className="font-black uppercase leading-[0.85] shrink-0 text-[clamp(3rem,10vw,140px)] text-[#171412]">
                    {service.number}
                  </span>
                  <div className="flex flex-col gap-2 sm:gap-4 md:gap-5 pt-1">
                    <span className="font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)] text-[#171412]">
                      {service.name}
                    </span>
                    <span className="font-light leading-[1.7] max-w-[672px] text-[clamp(0.85rem,1.6vw,1.25rem)] text-[#171412]/75">
                      {service.description}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== PROJECTS SECTION (Lightweight Two-Page Editorial Book) ===== */}
        <section
          id="projects"
          className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 overflow-x-clip"
        >
          <ProjectsBook />
        </section>

        {/* ===== CONTACT & FOOTER SECTION ===== */}
        <section id="contact" className="min-h-[85vh] flex flex-col justify-between py-24 px-6 sm:px-10 md:px-16 bg-[#0C0C0C] border-t border-[#D7E2EA]/10">
          <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center my-auto gap-10">
            <h2 className="hero-heading font-black uppercase leading-[0.86] tracking-[-0.02em] text-[clamp(3rem,11vw,140px)]">
              Let&apos;s Connect
            </h2>

            <p className="text-[#D7E2EA]/75 font-light max-w-xl text-base sm:text-xl leading-relaxed">
              Available for AI systems engineering, deterministic developer tooling, and high-concurrency backend architectures.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button onClick={handleCopyEmail} className="contact-btn">
                {emailCopied ? 'Email Copied ✓' : 'Copy Email Address'}
              </button>
              <a
                href={PERSONAL_INFO.resumePdf}
                download="Mohan_Sri_Raghuram_resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/40 px-8 py-3.5 text-[#D7E2EA] font-medium uppercase tracking-[0.1em] text-xs sm:text-sm hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-6 text-left">
              <button
                onClick={handleCopyEmail}
                className="p-5 rounded-3xl border border-[#D7E2EA]/20 bg-[#121318] hover:border-[#D7E2EA]/60 transition-colors flex flex-col gap-2 cursor-pointer text-left"
              >
                <div className="flex items-center justify-between text-[#D7E2EA]/60 font-mono text-xs">
                  <span>EMAIL</span>
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-[#D7E2EA] font-medium text-sm truncate">{PERSONAL_INFO.email}</span>
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-3xl border border-[#D7E2EA]/20 bg-[#121318] hover:border-[#D7E2EA]/60 transition-colors flex flex-col gap-2"
              >
                <div className="flex items-center justify-between text-[#D7E2EA]/60 font-mono text-xs">
                  <span>GITHUB</span>
                  <GithubIcon className="w-4 h-4" />
                </div>
                <span className="text-[#D7E2EA] font-medium text-sm">raghurammrsd</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-3xl border border-[#D7E2EA]/20 bg-[#121318] hover:border-[#D7E2EA]/60 transition-colors flex flex-col gap-2"
              >
                <div className="flex items-center justify-between text-[#D7E2EA]/60 font-mono text-xs">
                  <span>LINKEDIN</span>
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <span className="text-[#D7E2EA] font-medium text-sm">in/msriraghuram</span>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="p-5 rounded-3xl border border-[#D7E2EA]/20 bg-[#121318] hover:border-[#D7E2EA]/60 transition-colors flex flex-col gap-2"
              >
                <div className="flex items-center justify-between text-[#D7E2EA]/60 font-mono text-xs">
                  <span>PHONE</span>
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-[#D7E2EA] font-medium text-sm">{PERSONAL_INFO.phone}</span>
              </a>
            </div>
          </div>

          <footer className="max-w-6xl mx-auto w-full pt-8 border-t border-[#D7E2EA]/15 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#D7E2EA]/50">
            <span>MOHAN SRI RAGHURAM · B.TECH CSE (AI) · {EDUCATION_DATA.institution.toUpperCase()}</span>
            <span>{EDUCATION_DATA.location.toUpperCase()} · 2026</span>
          </footer>
        </section>
      </main>

      <Toast message={toastMessage} submessage={toastSub} visible={toastVisible} />
    </>
  );
}

export default App;
