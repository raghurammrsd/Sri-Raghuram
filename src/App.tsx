import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PERSONAL_INFO, EDUCATION_DATA, PROJECTS, INTERNSHIP_PROJECTS } from './data/portfolioData';
import { Toast } from './components/Toast';
import { ArrowUpRight, Check, Copy, FileDown, Mail, Phone, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './components/Icons';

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
  const projectsSectionRef = useRef<HTMLElement>(null);

  const [toastMessage, setToastMessage] = useState('');
  const [toastSub, setToastSub] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [pipCopied, setPipCopied] = useState(false);

  // Combined 5 flagship projects (4 core projects + Graph-One Internship flagship)
  const showcaseProjects = useMemo(
    () => [
      ...PROJECTS,
      INTERNSHIP_PROJECTS[0],
    ],
    []
  );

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

  // Scroll Listeners: Marquee parallax, About character reveal, Project sticky card scaling
  useEffect(() => {
    const handleScroll = () => {
      // 1. Marquee opposing horizontal drift
      if (marqueeSectionRef.current && marqueeRow1Ref.current && marqueeRow2Ref.current) {
        const rect = marqueeSectionRef.current.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrolled = window.scrollY - sectionTop + window.innerHeight;
        const offset = scrolled * 0.3;
        marqueeRow1Ref.current.style.transform = `translateX(${offset - 200}px)`;
        marqueeRow2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
      }

      // 2. About character-by-character opacity scrub
      if (aboutTextRef.current) {
        const rect = aboutTextRef.current.getBoundingClientRect();
        const viewH = window.innerHeight;
        const start = viewH * 0.8;
        const end = viewH * 0.2;
        const totalHeight = rect.height + (start - end);
        const scrolled = start - rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / totalHeight));

        const chars = aboutTextRef.current.querySelectorAll<HTMLElement>('.char-visible');
        const total = chars.length;
        chars.forEach((charEl, i) => {
          const charProgress = i / total;
          const charStart = Math.max(0, charProgress - 0.1);
          const charEnd = Math.min(1, charProgress + 0.05);
          let opacity: number;
          if (progress <= charStart) opacity = 0.2;
          else if (progress >= charEnd) opacity = 1;
          else opacity = 0.2 + (0.8 * (progress - charStart)) / (charEnd - charStart);
          charEl.style.opacity = String(opacity);
        });
      }

      // 3. Project sticky cards progressive scale
      if (projectsSectionRef.current) {
        const rect = projectsSectionRef.current.getBoundingClientRect();
        const sectionHeight = projectsSectionRef.current.scrollHeight;
        const scrolled = -rect.top;
        const denom = Math.max(1, sectionHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, scrolled / denom));

        const totalCards = showcaseProjects.length;
        const cards = projectsSectionRef.current.querySelectorAll<HTMLElement>('.tpl-project-card');
        cards.forEach((card) => {
          const index = parseInt(card.dataset.projectIndex || '0', 10);
          const rangeStart = index / totalCards;
          const targetScale = 1 - (totalCards - 1 - index) * 0.03;
          let scale: number;
          if (progress <= rangeStart) scale = 1;
          else scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
          scale = Math.max(targetScale, Math.min(1, scale));
          card.style.transform = `scale(${scale})`;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showcaseProjects.length]);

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
        {/* ===== HERO SECTION ===== */}
        <section className="h-screen flex flex-col relative overflow-x-clip">
          {/* MotionSites Background Video 1 */}
          <video
            src="/videos/bg-1.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none z-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C]/45 via-transparent to-[#0C0C0C] pointer-events-none z-0" />

          <div className="flex flex-col flex-1 px-2.5 md:px-10 relative z-10">
            {/* Navbar */}
            <div className="tpl-fade-in" style={{ '--fade-y': '-20px' } as React.CSSProperties} data-delay="0">
              <nav className="w-full flex justify-between items-center pt-6 px-6 md:pt-8 md:px-0">
                <a href="#about" className="text-[#D7E2EA] text-sm sm:text-base md:text-[1.35rem] font-medium uppercase tracking-[0.05em] hover:opacity-70 transition-opacity">
                  About
                </a>
                <a href="#services" className="text-[#D7E2EA] text-sm sm:text-base md:text-[1.35rem] font-medium uppercase tracking-[0.05em] hover:opacity-70 transition-opacity">
                  Services
                </a>
                <a href="#projects" className="text-[#D7E2EA] text-sm sm:text-base md:text-[1.35rem] font-medium uppercase tracking-[0.05em] hover:opacity-70 transition-opacity">
                  Projects
                </a>
                <a href={PERSONAL_INFO.resumePdf} download="Mohan_Sri_Raghuram_resume.pdf" className="text-[#D7E2EA] text-sm sm:text-base md:text-[1.35rem] font-medium uppercase tracking-[0.05em] hover:opacity-70 transition-opacity">
                  Resume
                </a>
                <a href="#contact" className="text-[#D7E2EA] text-sm sm:text-base md:text-[1.35rem] font-medium uppercase tracking-[0.05em] hover:opacity-70 transition-opacity">
                  Contact
                </a>
              </nav>
            </div>

            {/* Massive Gradient Hero Title */}
            <div className="mt-6 sm:mt-4 md:-mt-3 overflow-hidden tpl-fade-in" style={{ '--fade-y': '40px' } as React.CSSProperties} data-delay="150">
              <h1 className="hero-heading font-black uppercase leading-[0.86] tracking-[-0.025em] whitespace-nowrap w-full text-center text-[10.8vw] sm:text-[11vw] lg:text-[11.2vw] select-none">
                Hi, I&apos;m Raghuram
              </h1>
            </div>

            <div className="flex-1" />

            {/* Hero Bottom Row */}
            <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-0 relative z-20">
              <div className="tpl-fade-in" style={{ '--fade-y': '20px' } as React.CSSProperties} data-delay="350">
                <p className="text-[#D7E2EA] font-light uppercase tracking-[0.05em] leading-[1.4] max-w-[180px] sm:max-w-[230px] md:max-w-[290px] text-[clamp(0.75rem,1.4vw,1.35rem)]">
                  an ai systems engineer crafting deterministic &amp; scalable architectures
                </p>
              </div>

              <div className="tpl-fade-in flex flex-col items-end gap-3" style={{ '--fade-y': '20px' } as React.CSSProperties} data-delay="500">
                <button
                  onClick={handleCopyPip}
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 backdrop-blur-md text-[#D7E2EA] font-mono text-[11px] hover:border-[#D7E2EA]/60 transition-colors cursor-pointer"
                  title="Copy pip install command"
                >
                  <Terminal className="w-3.5 h-3.5 text-[#BBCCD7]" />
                  <span>pip install codegraph-engine</span>
                  {pipCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 opacity-60" />}
                </button>
                <a href="#contact" className="contact-btn">
                  Contact Me
                </a>
              </div>
            </div>
          </div>

          {/* Centered Magnetic Portrait */}
          <div
            ref={magnetWrapRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:translate-y-0 z-10 w-[260px] sm:w-[340px] md:w-[410px] lg:w-[470px] pointer-events-none"
          >
            <div
              ref={magnetInnerRef}
              className="tpl-fade-in will-change-transform"
              style={{ '--fade-y': '30px', transition: 'transform 0.6s ease-in-out' } as React.CSSProperties}
              data-delay="600"
            >
              <img
                src="/raghuram-portrait-nobg.png"
                alt="Mohan Sri Raghuram"
                className="w-full h-auto object-contain drop-shadow-[0_24px_55px_rgba(0,0,0,0.9)] [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
              />
            </div>
          </div>
        </section>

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
                      <span className="w-2 h-2 rounded-full bg-[#B600A8]" />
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
                      <span className="w-2 h-2 rounded-full bg-[#BE4C00]" />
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
        <section id="about" className="min-h-screen flex flex-col items-center justify-center py-20 px-5 sm:px-8 md:px-10 relative overflow-hidden">
          {/* MotionSites Background Video 2 */}
          <video
            src="/videos/bg-2.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none z-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C0C0C] via-[#0C0C0C]/35 to-[#0C0C0C] pointer-events-none z-0" />
          {/* 4 Floating Corner 3D Objects from Template */}
          <div
            className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0 tpl-fade-in"
            style={{ '--fade-x': '-80px', '--fade-y': '0px' } as React.CSSProperties}
            data-delay="100"
          >
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
              alt="Moon 3D object"
              className="w-full h-auto"
            />
          </div>
          <div
            className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] z-0 tpl-fade-in"
            style={{ '--fade-x': '-80px', '--fade-y': '0px' } as React.CSSProperties}
            data-delay="250"
          >
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
              alt="3D object"
              className="w-full h-auto"
            />
          </div>
          <div
            className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0 tpl-fade-in"
            style={{ '--fade-x': '80px', '--fade-y': '0px' } as React.CSSProperties}
            data-delay="150"
          >
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
              alt="Lego 3D object"
              className="w-full h-auto"
            />
          </div>
          <div
            className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] z-0 tpl-fade-in"
            style={{ '--fade-x': '80px', '--fade-y': '0px' } as React.CSSProperties}
            data-delay="300"
          >
            <img
              src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
              alt="3D group"
              className="w-full h-auto"
            />
          </div>

          <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24 max-w-[896px] w-full relative z-10">
            <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16 w-full">
              <div className="tpl-fade-in w-full" style={{ '--fade-y': '40px' } as React.CSSProperties} data-delay="0">
                <h2 className="hero-heading font-black uppercase leading-[0.85] tracking-[-0.02em] text-center w-full text-[clamp(3rem,12vw,160px)]">
                  About me
                </h2>
              </div>

              {/* Scroll-Scrubbed Character Opacity Reveal */}
              <p
                ref={aboutTextRef}
                className="text-[#D7E2EA] font-medium text-center leading-[1.7] max-w-[580px] text-[clamp(1rem,2vw,1.35rem)]"
              >
                {ABOUT_TEXT.split('').map((char, i) => (
                  <span key={i} className="relative inline-block">
                    <span className="invisible font-medium">{char === ' ' ? '\u00A0' : char}</span>
                    <span
                      className="char-visible absolute inset-0 font-medium text-[#D7E2EA] transition-opacity duration-100"
                      style={{ opacity: 0.2 }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  </span>
                ))}
              </p>
            </div>

            <div className="tpl-fade-in" style={{ '--fade-y': '20px' } as React.CSSProperties} data-delay="300">
              <a href="#contact" className="contact-btn">
                Contact Me
              </a>
            </div>
          </div>
        </section>

        {/* ===== SERVICES SECTION (Crisp White Rounded-Top Sheet) ===== */}
        <section
          id="services"
          className="flex flex-col py-20 px-5 sm:py-24 sm:px-8 md:py-32 md:px-10 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-white"
        >
          <div className="tpl-fade-in" style={{ '--fade-y': '40px' } as React.CSSProperties} data-delay="0">
            <h2 className="font-black uppercase leading-[0.85] tracking-[-0.02em] text-center w-full mb-16 sm:mb-20 md:mb-28 text-[clamp(3rem,12vw,160px)] text-[#0C0C0C]">
              Services
            </h2>
          </div>

          <div className="flex flex-col w-full items-center">
            {SERVICES.map((service, i) => (
              <div
                key={service.number}
                className="tpl-fade-in flex flex-col items-center w-full max-w-[1024px]"
                style={{ '--fade-y': '30px' } as React.CSSProperties}
                data-delay={String(i * 100)}
              >
                {i > 0 && <div className="w-full border-t border-[#0C0C0C]/15" />}
                <div className="flex items-start gap-6 sm:gap-8 md:gap-10 py-8 sm:py-10 md:py-12 w-full">
                  <span className="font-black uppercase leading-[0.85] shrink-0 text-[clamp(3rem,10vw,140px)] text-[#0C0C0C]">
                    {service.number}
                  </span>
                  <div className="flex flex-col gap-2 sm:gap-4 md:gap-5 pt-1">
                    <span className="font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)] text-[#0C0C0C]">
                      {service.name}
                    </span>
                    <span className="font-light leading-[1.7] max-w-[672px] text-[clamp(0.85rem,1.6vw,1.25rem)] text-[#0C0C0C]/65">
                      {service.description}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== PROJECTS SECTION (Sticky-Stacking Scaling Cards) ===== */}
        <section
          ref={projectsSectionRef}
          id="projects"
          className="relative px-5 sm:px-8 md:px-10 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 bg-[#0C0C0C]"
        >
          <div className="flex flex-col items-center py-20 sm:py-24 md:py-32">
            <div className="tpl-fade-in w-full" style={{ '--fade-y': '40px' } as React.CSSProperties} data-delay="0">
              <h2 className="hero-heading font-black uppercase leading-[0.85] tracking-[-0.02em] text-center w-full text-[clamp(3rem,12vw,160px)]">
                Projects
              </h2>
            </div>
          </div>

          <div>
            {showcaseProjects.map((project, index) => {
              const displayNum = String(index + 1).padStart(2, '0');
              const liveUrl = project.links.liveDemo || project.links.github || '#';
              const heroMetric = project.metrics[0]?.value || 'VERIFIED';
              const heroMetricLabel = project.metrics[0]?.label || 'ARCHITECTURE';
              const terminalCmd =
                project.terminalSimulation?.command ||
                `deploy --project ${(project.repoName || project.id).toLowerCase()} --verify`;
              const terminalLines =
                project.terminalSimulation?.outputLines?.slice(0, 3) || [
                  `✓ ${project.deploymentStatus}`,
                  `✓ Stack: ${project.techStack.slice(0, 3).join(' · ')}`,
                  `✓ Production contracts verified`,
                ];

              return (
                <div
                  key={project.id}
                  className="h-[80vh] sm:h-[84vh] flex items-start justify-center sticky top-16 sm:top-20 md:top-24"
                >
                  <div
                    data-project-index={index}
                    style={{ top: `${index * 22}px`, transformOrigin: 'top center' }}
                    className="tpl-project-card absolute w-full max-w-[1600px] rounded-[34px] sm:rounded-[48px] md:rounded-[56px] border-2 border-[#D7E2EA] p-5 sm:p-7 md:p-9 flex flex-col gap-5 sm:gap-6 md:gap-8 bg-[#0C0C0C] shadow-[0_-18px_60px_rgba(0,0,0,0.85)] will-change-transform"
                  >
                    {/* Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-5 sm:gap-8 md:gap-10">
                        <span className="text-[#D7E2EA] font-black uppercase leading-[0.85] text-[clamp(2.8rem,8vw,110px)]">
                          {displayNum}
                        </span>
                        <div className="flex flex-col gap-1">
                          <span className="text-[#BBCCD7]/70 font-mono uppercase tracking-[0.12em] text-xs sm:text-sm">
                            {project.category}
                          </span>
                          <span className="text-[#D7E2EA] font-bold tracking-tight text-[clamp(1.25rem,2.4vw,2.2rem)]">
                            {project.title}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center">
                        <a
                          href={project.links.github || liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full border border-[#D7E2EA]/35 px-5 py-2.5 text-[#D7E2EA]/85 font-medium uppercase tracking-[0.1em] text-xs sm:text-sm hover:bg-[#D7E2EA]/10 transition-colors"
                        >
                          GitHub
                        </a>
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 sm:px-9 py-2.5 sm:py-3 text-[#D7E2EA] font-medium uppercase tracking-[0.1em] text-xs sm:text-sm whitespace-nowrap hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors"
                        >
                          <span>{project.id === 'codegraph-mcp' ? 'PyPI Registry' : 'Live Project'}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    {/* 2-Column Visual Showcase (40% / 60% matching template) */}
                    <div className="flex flex-col md:flex-row gap-4 md:gap-5 w-full">
                      {/* Left Column (40%): Giant Impact Metric + Live Terminal Console */}
                      <div className="flex flex-col gap-4 md:gap-5 w-full md:w-[40%]">
                        {/* Top Visual Block: Oversized Metallic Metric */}
                        <div className="rounded-[24px] md:rounded-[38px] border border-[#D7E2EA]/18 bg-gradient-to-br from-[#171922] via-[#101218] to-[#0C0C0C] p-6 sm:p-7 flex flex-col justify-between min-h-[145px] sm:min-h-[175px] relative overflow-hidden">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#BBCCD7]/70">
                              {heroMetricLabel}
                            </span>
                            <span className="w-2 h-2 rounded-full bg-[#B600A8]" />
                          </div>
                          <div className="hero-heading font-black uppercase leading-[0.92] tracking-tight text-3xl sm:text-4xl lg:text-5xl mt-3">
                            {heroMetric}
                          </div>
                        </div>

                        {/* Bottom Visual Block: Dark Terminal Console */}
                        <div className="rounded-[24px] md:rounded-[38px] border border-[#D7E2EA]/18 bg-[#101116] p-5 sm:p-6 flex flex-col justify-between flex-1 min-h-[175px] sm:min-h-[225px]">
                          <div className="flex items-center justify-between pb-3 border-b border-[#D7E2EA]/10">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#B600A8]/80" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#7621B0]/80" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#BE4C00]/80" />
                            </div>
                            <span className="font-mono text-[10px] text-[#D7E2EA]/45 uppercase tracking-widest">
                              RUNTIME
                            </span>
                          </div>
                          <div className="font-mono text-[11px] sm:text-xs space-y-2 my-auto py-3 overflow-hidden">
                            <div className="text-[#BBCCD7] truncate">
                              <span className="text-[#B600A8] mr-1.5">$</span>
                              {terminalCmd}
                            </div>
                            {terminalLines.map((line, lIdx) => (
                              <div key={lIdx} className="text-[#D7E2EA]/75 truncate text-[10.5px] sm:text-[11px]">
                                {line}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Column (60%): Large Editorial Showcase Stage */}
                      <div className="w-full md:w-[60%] rounded-[24px] md:rounded-[38px] border border-[#D7E2EA]/18 bg-gradient-to-br from-[#161820] via-[#111218] to-[#0C0C0C] p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-6">
                        <div className="space-y-5">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D7E2EA] px-3 py-1 rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C]/60">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              {project.deploymentStatus}
                            </span>
                            <span className="font-mono text-xs text-[#D7E2EA]/45 hidden sm:inline">
                              {project.repoName}
                            </span>
                          </div>

                          <p className="text-[#D7E2EA] font-normal text-lg sm:text-2xl md:text-[1.6rem] leading-[1.35]">
                            {project.tagline}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            {project.architectureHighlights.slice(0, 2).map((hl, hIdx) => (
                              <div
                                key={hIdx}
                                className="p-3.5 rounded-2xl border border-[#D7E2EA]/12 bg-[#0C0C0C]/55 text-[#D7E2EA]/80 text-xs sm:text-sm font-light leading-relaxed"
                              >
                                {hl}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#D7E2EA]/12">
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 5).map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[10.5px] px-3 py-1 rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA]/90 bg-[#0C0C0C]/70"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono text-[11px] text-[#BBCCD7]/70 shrink-0">
                            {project.metrics[1]?.value || 'PRODUCTION VERIFIED'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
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
