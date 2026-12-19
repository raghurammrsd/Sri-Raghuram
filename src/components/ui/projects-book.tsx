import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Terminal } from 'lucide-react';
import { INTERNSHIP_PROJECTS, PROJECTS } from '@/data/portfolioData';

interface BookProject {
  id: string;
  number: string;
  category: string;
  title: string;
  tagline: string;
  status: string;
  metricValue: string;
  metricLabel: string;
  secondaryMetric: string;
  command: string;
  outputLines: string[];
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel: string;
}

const BOOK_PROJECTS: BookProject[] = [PROJECTS[0], INTERNSHIP_PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[3], PROJECTS[4]]
  .filter(Boolean)
  .map((project, index) => ({
    id: project.id,
    number: String(index + 1).padStart(2, '0'),
    category: project.category,
    title: project.title,
    tagline: project.tagline,
    status: project.deploymentStatus,
    metricValue: project.metrics[0]?.value || 'VERIFIED',
    metricLabel: project.metrics[0]?.label || 'BENCHMARK',
    secondaryMetric: project.metrics[1]?.value || 'PRODUCTION',
    command:
      project.terminalSimulation?.command ||
      `inspect --project ${(project.repoName || project.id).toLowerCase()}`,
    outputLines:
      project.terminalSimulation?.outputLines?.slice(0, 3) || [
        `✓ ${project.deploymentStatus}`,
        `✓ Stack: ${project.techStack.slice(0, 3).join(' · ')}`,
        '✓ Deterministic contracts verified',
      ],
    highlights: project.architectureHighlights.slice(0, 3),
    techStack: project.techStack.slice(0, 5),
    githubUrl: project.links.github,
    liveUrl: project.links.liveDemo || project.links.github,
    liveLabel: project.id === 'codegraph-mcp' ? 'PyPI Registry' : 'Live Project',
  }));

const TOTAL_SPREADS = BOOK_PROJECTS.length + 1; // 0 = Contents, 1..5 = Projects

// Scroll progress thresholds along the sticky runway:
// [0.00 - 0.08): closed start cover
// [0.08 - 0.86): open spreads 0..5 (Contents + 5 Projects)
// [0.86 - 1.00]: book closes before scrolling down to Contact
function spreadFromProgress(progress: number): number {
  if (progress < 0.08 || progress >= 0.86) return -1;
  const normalized = (progress - 0.08) / (0.86 - 0.08);
  return Math.min(TOTAL_SPREADS - 1, Math.floor(normalized * TOTAL_SPREADS));
}

function progressForSpread(target: number): number {
  if (target < 0) return 0;
  return 0.08 + ((target + 0.5) / TOTAL_SPREADS) * (0.86 - 0.08);
}

function BookLeaf({
  spreadIndex,
  side,
  onSelectChapter,
}: {
  spreadIndex: number;
  side: 'left' | 'right';
  onSelectChapter?: (target: number) => void;
}) {
  const project = spreadIndex >= 1 ? BOOK_PROJECTS[spreadIndex - 1] : null;

  if (side === 'left') {
    return (
      <div
        className="w-full h-full bg-[#EFE9DC] text-[#23231F] p-6 sm:p-9 flex flex-col justify-between overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(90deg, transparent 88%, rgba(16,18,28,0.09) 100%)',
        }}
      >
        {spreadIndex === 0 && (
          <>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#23231F]/60 mb-4">
                RAGHURAM. · INDEX
              </div>
              <h3
                className="text-4xl sm:text-5xl font-normal tracking-[-0.04em] text-[#23231F]"
                style={{ fontFamily: "'Literata', Georgia, serif" }}
              >
                Contents<span className="text-[#FF4B2B]">.</span>
              </h3>
            </div>

            <ul className="divide-y divide-[#23231F]/15 border-y border-[#23231F]/15 my-3">
              {BOOK_PROJECTS.map((proj, idx) => (
                <li key={proj.id}>
                  <button
                    type="button"
                    onClick={() => onSelectChapter?.(idx + 1)}
                    className="w-full py-2.5 flex items-center justify-between text-left group hover:pl-1.5 transition-all"
                  >
                    <div>
                      <span className="font-bold text-sm sm:text-base tracking-tight text-[#23231F] group-hover:text-[#FF4B2B] transition-colors">
                        {proj.number}. {proj.title}
                      </span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#23231F]/55">
                        {proj.category}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#23231F]/40 group-hover:text-[#FF4B2B]" />
                  </button>
                </li>
              ))}
            </ul>

            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#23231F]/55">
              Scroll or click chapter to turn page
            </p>
          </>
        )}

        {project && (
          <>
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#23231F]/60">
                <span>CHAPTER {project.number}</span>
                <span className="text-[#FF4B2B] font-semibold">{project.category}</span>
              </div>

              <h3
                className="font-medium tracking-[-0.03em] leading-[1.02] text-3xl sm:text-4xl text-[#171412]"
                style={{ fontFamily: "'Literata', Georgia, serif" }}
              >
                {project.title}
              </h3>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#23231F]/80">
                {project.tagline}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#23231F]/15">
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#23231F]/55">
                    {project.metricLabel}
                  </span>
                  <span
                    className="font-medium text-2xl sm:text-3xl tracking-[-0.03em] text-[#171412]"
                    style={{ fontFamily: "'Literata', Georgia, serif" }}
                  >
                    {project.metricValue}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-full bg-[#171412] text-[#F5F2EB]">
                  {project.secondaryMetric}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#171412] text-[#F5F2EB] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-[#FF4B2B] hover:text-[#0C0C0C] transition-colors"
                  >
                    <span>{project.liveLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#171412]/30 text-[#171412] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] hover:border-[#171412] transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className="w-full h-full bg-[#15171D] text-[#E6ECEF] p-6 sm:p-9 flex flex-col justify-between overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.28) 0%, transparent 9%)',
      }}
    >
      {spreadIndex === 0 && (
        <>
          <div className="space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAD3B5]">
              VOLUME OVERVIEW
            </span>
            <h3
              className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] leading-tight text-[#F5F2EB]"
              style={{ fontFamily: "'Literata', Georgia, serif" }}
            >
              Deterministic AI systems, built for production.
            </h3>
            <p className="text-sm leading-relaxed text-[#D7E2EA]/75">
              Every chapter documents a shipped architecture: Python AST static analysis, 600+ source AsyncIO crawlers, deterministic FastAPI compilers, and spatial voice search.
            </p>
          </div>

          <div className="rounded-xl border border-[#D7E2EA]/15 bg-[#0C0D10] p-4 font-mono text-xs space-y-1.5">
            <div className="text-[#FF4B2B]">$ pip install codegraph-engine</div>
            <div className="text-[#D7E2EA]/75">✓ Published PyPI v3.0.1 (&lt; 4.2ms AST)</div>
            <div className="text-[#D7E2EA]/75">✓ 600+ AsyncIO Ingestion Verified</div>
            <div className="text-[#D7E2EA]/75">✓ Live on Cloudflare &amp; Render</div>
          </div>
        </>
      )}

      {project && (
        <>
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border border-[#D7E2EA]/20 bg-[#0C0D10]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {project.status}
              </span>
              <span className="font-mono text-[10px] text-[#D7E2EA]/45">ARCHITECTURE</span>
            </div>

            <ul className="space-y-2">
              {project.highlights.map((hl, i) => (
                <li
                  key={i}
                  className="p-3 rounded-xl border border-[#D7E2EA]/12 bg-[#0C0D10]/80 text-xs sm:text-[13px] leading-relaxed text-[#D7E2EA]/85"
                >
                  <span className="font-mono text-[#FF4B2B] mr-2">0{i + 1}.</span>
                  {hl}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-[#D7E2EA]/15 bg-[#0A0B0E] p-3.5 font-mono text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 text-[#D7E2EA]/50 pb-1 border-b border-[#D7E2EA]/10">
                <Terminal className="w-3 h-3 text-[#FF4B2B]" />
                <span>RUNTIME</span>
              </div>
              <div className="text-[#F5F2EB] truncate">
                <span className="text-[#FF4B2B] mr-1">$</span>
                {project.command}
              </div>
              {project.outputLines.map((line, idx) => (
                <div key={idx} className="text-[#D7E2EA]/70 truncate">
                  {line}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA]/90 bg-[#0C0D10]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

interface TurnState {
  from: number;
  to: number;
  dir: 1 | -1;
  angle: number;
}

export function ProjectsBook() {
  const [spread, setSpread] = useState<number>(-1);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [turn, setTurn] = useState<TurnState | null>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const spreadRef = useRef<number>(-1);
  const turnTimerRef = useRef<number | null>(null);
  const flipRafRef = useRef<number | null>(null);

  const triggerSpreadChange = useCallback((next: number) => {
    const prev = spreadRef.current;
    if (next === prev) return;
    spreadRef.current = next;

    if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current);
    if (flipRafRef.current) window.cancelAnimationFrame(flipRafRef.current);

    // Cover open or close uses the hardcover frontboard flip
    if (prev === -1 || next === -1) {
      setTurn(null);
      setSpread(next);
      return;
    }

    const dir: 1 | -1 = next > prev ? 1 : -1;
    const startAngle = dir === 1 ? 0 : -180;
    const endAngle = dir === 1 ? -180 : 0;

    setTurn({ from: prev, to: next, dir, angle: startAngle });
    setSpread(next);

    flipRafRef.current = window.requestAnimationFrame(() => {
      flipRafRef.current = window.requestAnimationFrame(() => {
        setTurn((curr) => (curr ? { ...curr, angle: endAngle } : null));
      });
    });

    turnTimerRef.current = window.setTimeout(() => {
      setTurn(null);
    }, 520);
  }, []);

  // Scroll runway listener: keeps book pinned while flipping chapters, closes book at end, then continues down
  useEffect(() => {
    let scrollRaf = 0;

    const syncWithScroll = () => {
      scrollRaf = 0;
      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / total));

      setScrollProgress(progress);
      const target = spreadFromProgress(progress);
      if (target !== spreadRef.current) {
        triggerSpreadChange(target);
      }
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(syncWithScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    syncWithScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (turnTimerRef.current) window.clearTimeout(turnTimerRef.current);
      if (flipRafRef.current) window.cancelAnimationFrame(flipRafRef.current);
    };
  }, [triggerSpreadChange]);

  const scrollToSpread = useCallback((target: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const clamped = Math.max(-1, Math.min(TOTAL_SPREADS - 1, target));
    const rect = el.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScroll = runwayTop + progressForSpread(clamped) * total;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }, []);

  const closed = spread < 0;
  const maxSpread = TOTAL_SPREADS - 1;
  const closingAtEnd = scrollProgress >= 0.86;

  const leftIndex = turn ? (turn.dir === 1 ? turn.from : turn.to) : Math.max(0, spread);
  const rightIndex = turn ? (turn.dir === 1 ? turn.to : turn.from) : Math.max(0, spread);
  const frontIndex = turn ? (turn.dir === 1 ? turn.from : turn.to) : 0;
  const backIndex = turn ? (turn.dir === 1 ? turn.to : turn.from) : 0;

  const currentProject = spread >= 1 ? BOOK_PROJECTS[spread - 1] : null;
  const chapterLabel = closed
    ? closingAtEnd
      ? '2026 · Complete'
      : '2026 · Cover'
    : spread === 0
    ? '00 · Contents'
    : `${currentProject?.number} · ${currentProject?.title}`;

  const mobileIndex = Math.max(0, spread);
  const mobileProject = mobileIndex >= 1 ? BOOK_PROJECTS[mobileIndex - 1] : null;

  return (
    <>
      {/* ===== MOBILE EDITION (< 768px): Native tap/swipe-friendly card, no scroll-trap ===== */}
      <div
        className="md:hidden w-full bg-[#101014] text-[#F4EEE2] px-4 py-14 flex flex-col gap-5"
        style={{
          fontFamily: "'Figtree', -apple-system, BlinkMacSystemFont, sans-serif",
          backgroundImage:
            'radial-gradient(ellipse 90% 60% at 50% 30%, #20222a 0%, #121318 60%, #0b0b0e 100%)',
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF4B2B] block mb-1">
              Selected Works · 2026
            </span>
            <h2
              className="text-3xl font-normal tracking-[-0.03em] text-[#F5F2EB]"
              style={{ fontFamily: "'Literata', Georgia, serif" }}
            >
              Projects<span className="text-[#FF4B2B]">.</span>
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#EAD3B5]/70">
            {mobileIndex === 0 ? 'Index' : `${mobileProject?.number} / 0${BOOK_PROJECTS.length}`}
          </span>
        </div>

        {/* Horizontal Chapter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => triggerSpreadChange(0)}
            className={`shrink-0 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] border transition-colors ${
              mobileIndex === 0
                ? 'bg-[#FF4B2B] text-[#0C0C0C] border-[#FF4B2B] font-bold'
                : 'border-[#F4EEE2]/20 text-[#F4EEE2]/75'
            }`}
          >
            Index
          </button>
          {BOOK_PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => triggerSpreadChange(idx + 1)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] border transition-colors ${
                mobileIndex === idx + 1
                  ? 'bg-[#FF4B2B] text-[#0C0C0C] border-[#FF4B2B] font-bold'
                  : 'border-[#F4EEE2]/20 text-[#F4EEE2]/75'
              }`}
            >
              {proj.number} · {proj.title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Mobile Active Spread Card */}
        <div className="rounded-xl overflow-hidden border border-[#2a2b24]/40 shadow-2xl">
          <BookLeaf
            spreadIndex={mobileIndex}
            side="left"
            onSelectChapter={(target) => triggerSpreadChange(target)}
          />
          <div className="border-t border-[#23231F]/15">
            <BookLeaf spreadIndex={mobileIndex} side="right" />
          </div>
        </div>

        {/* Mobile Prev / Next Bar */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => triggerSpreadChange(Math.max(0, mobileIndex - 1))}
            disabled={mobileIndex <= 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#F4EEE2]/25 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F4EEE2] disabled:opacity-30"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>
          <span className="font-mono text-[11px] text-[#EAD3B5] truncate max-w-[150px]">
            {mobileIndex === 0 ? '00 · Contents' : `${mobileProject?.number} · ${mobileProject?.title}`}
          </span>
          <button
            type="button"
            onClick={() => triggerSpreadChange(Math.min(maxSpread, mobileIndex + 1))}
            disabled={mobileIndex >= maxSpread}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#F4EEE2]/25 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F4EEE2] disabled:opacity-30"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ===== DESKTOP EDITION (md+): 3D Scroll-to-Open & Flip Book ===== */}
      <div ref={runwayRef} className="hidden md:block relative w-full h-[360svh]">
      <div
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'PageDown') {
            e.preventDefault();
            scrollToSpread(spread + 1);
          } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
            e.preventDefault();
            scrollToSpread(spread - 1);
          }
        }}
        aria-label="Interactive Projects Book"
        className="sticky top-0 w-full h-[100svh] bg-[#101014] text-[#F4EEE2] overflow-hidden flex flex-col justify-between px-4 sm:px-10 md:px-14 py-5 sm:py-10 select-none outline-none"
        style={{
          fontFamily: "'Figtree', -apple-system, BlinkMacSystemFont, sans-serif",
          backgroundImage:
            'radial-gradient(ellipse 70% 60% at 50% 48%, #20222a 0%, #121318 58%, #0b0b0e 100%)',
        }}
      >
        {/* Top Desk Header */}
        <header className="relative z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-black tracking-[-0.04em] text-base sm:text-xl text-[#F5F2EB]">
              RAGHURAM.
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2E2C9]/60">
              · Projects Volume
            </span>
          </div>

          {/* Quick Chapter Pills (horizontal scroll on mobile) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap sm:justify-end">
            <button
              type="button"
              onClick={() => scrollToSpread(-1)}
              className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-colors border ${
                spread === -1
                  ? 'bg-[#FF4B2B] text-[#0C0C0C] border-[#FF4B2B] font-bold'
                  : 'border-[#F4EEE2]/20 text-[#F4EEE2]/70 hover:border-[#F4EEE2]/50'
              }`}
            >
              Cover
            </button>
            <button
              type="button"
              onClick={() => scrollToSpread(0)}
              className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-colors border ${
                spread === 0
                  ? 'bg-[#FF4B2B] text-[#0C0C0C] border-[#FF4B2B] font-bold'
                  : 'border-[#F4EEE2]/20 text-[#F4EEE2]/70 hover:border-[#F4EEE2]/50'
              }`}
            >
              Index
            </button>
            {BOOK_PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => scrollToSpread(idx + 1)}
                className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] transition-colors border ${
                  spread === idx + 1
                    ? 'bg-[#FF4B2B] text-[#0C0C0C] border-[#FF4B2B] font-bold'
                    : 'border-[#F4EEE2]/20 text-[#F4EEE2]/70 hover:border-[#F4EEE2]/50'
                }`}
              >
                {proj.number}
              </button>
            ))}
          </div>
        </header>

        {/* Center Stage: Intro + 3D Book Rig */}
        <div className="relative z-10 flex-1 flex items-center justify-center my-2">
          {/* Left Desk Intro (pinned left when cover is closed, fades out on open) */}
          <div
            className="hidden lg:flex flex-col w-[38%] max-w-[460px] absolute left-[4%] xl:left-[6%] z-20 transition-all duration-500 ease-out"
            style={{
              opacity: closed ? 1 : 0,
              transform: closed ? 'translate3d(0,0,0)' : 'translate3d(-32px,0,0)',
              pointerEvents: closed ? 'auto' : 'none',
            }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EAD3B5] flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 bg-[#FF4B2B] inline-block" />
              Selected Works · 2026
            </p>
            <h2
              className="font-normal tracking-[-0.045em] leading-[0.92] text-[clamp(3.8rem,6.4vw,6.2rem)] text-[#F2EEE2]"
              style={{ fontFamily: "'Literata', Georgia, serif" }}
            >
              Selected
              <br />
              <em className="italic font-normal text-[#EAD3B5]">systems.</em>
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#E2D9C9]/85 max-w-[32ch]">
              {closingAtEnd
                ? 'Volume complete. Keep scrolling down to Connect & Resume.'
                : 'Scroll down to open the cover and flip through CodeGraph MCP, Graph-One 600+, AI App Compiler, DUNDOO, RealMockAI, and Orriv.'}
            </p>
            <button
              type="button"
              onClick={() => scrollToSpread(0)}
              className="mt-7 self-start inline-flex items-center gap-2.5 rounded-full border border-[#EAD3B5]/45 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F2EB] hover:bg-[#FF4B2B] hover:border-[#FF4B2B] hover:text-[#0C0C0C] transition-colors"
            >
              <span>{closingAtEnd ? 'Reopen Book' : 'Open Book'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 3D Book Rig — larger, positioned cleanly beside Intro when closed */}
          <div
            className="relative w-full max-w-[1140px] h-[68svh] md:h-[590px] transition-transform duration-500 ease-out"
            style={{
              transform: closed
                ? 'perspective(1600px) rotateX(8deg) rotateY(-3deg) rotateZ(-2deg) scale(0.96)'
                : 'translateX(0%) perspective(1600px) rotateX(4deg) rotateY(0deg) rotateZ(0deg) scale(1)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Open Two-Page Spread (scrollable vertically on mobile if needed, crisp 2-column on md+) */}
            <div
              className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 rounded-lg overflow-y-auto md:overflow-hidden border border-[#2a2b24]/40 shadow-[0_24px_50px_rgba(0,0,0,0.65)] transition-opacity duration-300"
              style={{
                opacity: closed ? 0 : 1,
                pointerEvents: closed ? 'none' : 'auto',
              }}
            >
              <div className="relative w-full h-full border-b md:border-b-0 md:border-r border-[#23231F]/15">
                <BookLeaf spreadIndex={leftIndex} side="left" onSelectChapter={scrollToSpread} />
              </div>
              <div className="relative w-full h-full">
                <BookLeaf spreadIndex={rightIndex} side="right" />
              </div>
            </div>

            {/* 3D Turning Page Leaf */}
            {turn && !closed && (
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-0 z-20"
                style={{ perspective: '2000px' }}
              >
                <div
                  className="absolute top-0 left-1/2 w-1/2 h-full"
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${turn.angle}deg)`,
                    transition: 'transform 520ms cubic-bezier(0.22, 0.72, 0.18, 1)',
                    willChange: 'transform',
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-r-lg overflow-hidden shadow-2xl"
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  >
                    <BookLeaf spreadIndex={frontIndex} side="right" />
                  </div>
                  <div
                    className="absolute inset-0 rounded-l-lg overflow-hidden shadow-2xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <BookLeaf spreadIndex={backIndex} side="left" />
                  </div>
                </div>
              </div>
            )}

            {/* Hardcover Front Board */}
            <button
              type="button"
              onClick={() => scrollToSpread(0)}
              aria-label="Open Projects Book"
              className="hidden md:flex absolute top-0 left-1/2 w-1/2 h-full z-30 origin-left rounded-r-lg bg-[#18191E] border border-[#F4EEE2]/15 shadow-[0_20px_50px_rgba(0,0,0,0.75)] p-10 flex-col justify-between text-left transition-transform duration-700 ease-out"
              style={{
                transform: closed
                  ? 'perspective(1450px) rotateY(0deg)'
                  : 'perspective(1450px) rotateY(-180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: closed ? 'auto' : 'none',
              }}
            >
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#F5F2EB]/80">
                RAGHURAM.
              </span>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF4B2B] mb-2">
                  VOLUME 2026
                </span>
                <span
                  className="block font-normal text-4xl sm:text-5xl tracking-[-0.04em] text-[#F5F2EB]"
                  style={{ fontFamily: "'Literata', Georgia, serif" }}
                >
                  Projects<span className="text-[#FF4B2B]">.</span>
                </span>
                <span className="block mt-2 font-mono text-xs text-[#F4EEE2]/60">
                  {closingAtEnd
                    ? 'Closed · Scroll down for Contact'
                    : '6 Shipped Systems · Scroll to open'}
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EAD3B5]/70">
                CodeGraph · Graph-One · Compiler · DUNDOO · RealMockAI · Orriv.
              </span>
            </button>

            {/* Mobile Closed Cover */}
            {closed && (
              <button
                type="button"
                onClick={() => scrollToSpread(0)}
                className="md:hidden absolute inset-0 rounded-xl bg-[#18191E] border border-[#F4EEE2]/20 p-8 flex flex-col justify-between text-left shadow-2xl"
              >
                <span className="font-mono text-xs tracking-[0.18em] uppercase text-[#F5F2EB]/80">
                  RAGHURAM.
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF4B2B] mb-2">
                    SELECTED SYSTEMS · 2026
                  </span>
                  <span className="block font-black text-4xl tracking-tight text-[#F5F2EB]">
                    Projects.
                  </span>
                  <span className="block mt-3 text-sm text-[#E2D9C9]/75">
                    {closingAtEnd
                      ? 'Volume closed. Scroll down for Contact.'
                      : 'Scroll down to open and inspect all 6 systems.'}
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#EAD3B5]">
                  {closingAtEnd ? 'Reopen Volume' : 'Open Volume'} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom Reader Bar */}
        <footer className="relative z-20 flex items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSpread(spread - 1)}
              disabled={spread <= -1}
              aria-label="Previous page"
              className="w-8 h-8 rounded-full border border-[#F4EEE2]/25 flex items-center justify-center text-[#F4EEE2] disabled:opacity-30 hover:bg-[#FF4B2B] hover:border-[#FF4B2B] hover:text-[#0C0C0C] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSpread(spread + 1)}
              disabled={spread >= maxSpread}
              aria-label="Next page"
              className="w-8 h-8 rounded-full border border-[#F4EEE2]/25 flex items-center justify-center text-[#F4EEE2] disabled:opacity-30 hover:bg-[#FF4B2B] hover:border-[#FF4B2B] hover:text-[#0C0C0C] transition-colors"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.12em] text-[#E4D4BE]/70 ml-2">
              {closingAtEnd
                ? 'Book closed · Continue scrolling down'
                : closed
                ? 'Scroll down to open book'
                : 'Scroll down to turn pages'}
            </span>
          </div>

          <div className="font-mono text-xs font-semibold text-[#F5F2EB]">{chapterLabel}</div>

          <div className="w-20 sm:w-28 h-[2px] bg-[#E1CFB7]/25 overflow-hidden rounded-full">
            <div
              className="h-full bg-[#FF4B2B] transition-transform duration-200 origin-left"
              style={{ transform: `scaleX(${Math.max(0.06, scrollProgress)})` }}
            />
          </div>
        </footer>
      </div>
    </div>
    </>
  );
}
