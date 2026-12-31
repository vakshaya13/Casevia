import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileText,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { CaseviaLogo } from '../components/ui/CaseviaLogo';

interface OnboardingViewProps {
  onComplete: () => void;
}

interface OnboardingSlide {
  eyebrow: string;
  title: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  highlights: { label: string; detail: string }[];
  statValue: string;
  statLabel: string;
  visualTitle: string;
  visualItems: { title: string; meta: string; status: string }[];
}

const SLIDES: OnboardingSlide[] = [
  {
    eyebrow: 'Welcome to Casevia',
    title: 'Modern Counsel, Unified in One Workspace',
    description:
      'Casevia replaces fragmented spreadsheets, scattered emails, and manual dockets with a single, serene command center designed specifically for legal professionals and compliance teams.',
    icon: Scale,
    highlights: [
      {
        label: 'Purpose-built for law',
        detail: 'Structured around matters, filings, counsel, and client privilege.',
      },
      {
        label: 'Zero learning curve',
        detail: 'Clean editorial interface that keeps every team member aligned.',
      },
      {
        label: 'Built to scale',
        detail: 'Supports solo practitioners, boutique firms, and enterprise legal ops.',
      },
    ],
    statValue: '3.2×',
    statLabel: 'Faster matter preparation',
    visualTitle: 'Active Practice Overview',
    visualItems: [
      { title: 'Commercial Arbitration #CV-408', meta: 'Hearing in 4 days · Lead Counsel', status: 'Active' },
      { title: 'Regulatory Compliance Audit', meta: '12 filings verified · Q4 Review', status: 'On Track' },
      { title: 'IP Portfolio Acquisition', meta: 'Due diligence packet ready', status: 'Review' },
    ],
  },
  {
    eyebrow: 'Benefit 01 · Case Intelligence',
    title: 'Every Document & Docket at Your Fingertips',
    description:
      'Organize briefs, exhibits, contracts, and correspondence by matter. Instantly surface key clauses, prior decisions, and version histories without digging through endless folders.',
    icon: FileText,
    highlights: [
      {
        label: 'Centralized matter vaults',
        detail: 'Keep all pleadings, evidence, and client notes neatly linked.',
      },
      {
        label: 'Instant cross-case search',
        detail: 'Find parties, citations, and documents in milliseconds.',
      },
      {
        label: 'Full version traceability',
        detail: 'Always know who reviewed, edited, or approved each filing.',
      },
    ],
    statValue: '68%',
    statLabel: 'Less time searching records',
    visualTitle: 'Matter Document Vault',
    visualItems: [
      { title: 'Master Service Agreement v4.pdf', meta: 'Approved · Redlines resolved', status: 'Final' },
      { title: 'Exhibit B — Witness Transcript', meta: 'Indexed · 42 key citations', status: 'Verified' },
      { title: 'Motion to Dismiss — Draft', meta: 'Updated 18m ago · 2 comments', status: 'Draft' },
    ],
  },
  {
    eyebrow: 'Benefit 02 · Deadlines & Collaboration',
    title: 'Never Miss a Critical Hearing or Filing',
    description:
      'Coordinate seamlessly across partners, paralegals, and outside counsel. Automated timelines, milestone checklists, and proactive reminders keep every case moving forward on schedule.',
    icon: CalendarClock,
    highlights: [
      {
        label: 'Automated court calendars',
        detail: 'Track statutory deadlines, hearings, and filing windows effortlessly.',
      },
      {
        label: 'Clear ownership',
        detail: 'Assign tasks with priority levels and real-time completion status.',
      },
      {
        label: 'Team alignment',
        detail: 'Share concise case briefings without endless email threads.',
      },
    ],
    statValue: '99.4%',
    statLabel: 'On-time filing reliability',
    visualTitle: 'Upcoming Critical Milestones',
    visualItems: [
      { title: 'Submit Discovery Responses', meta: 'Due Tomorrow · Paralegal Team', status: 'Priority' },
      { title: 'Pre-Trial Status Conference', meta: 'Jan 06 · Hon. M. Patel', status: 'Scheduled' },
      { title: 'Client Strategy Briefing', meta: 'Jan 09 · Executive Counsel', status: 'Confirmed' },
    ],
  },
  {
    eyebrow: 'Benefit 03 · Trust & Confidentiality',
    title: 'Enterprise-Grade Security Built for Privilege',
    description:
      'Client trust is the foundation of every practice. Casevia safeguards sensitive legal records with role-based access controls, encrypted storage, and complete audit trails.',
    icon: ShieldCheck,
    highlights: [
      {
        label: 'Role-based permissions',
        detail: 'Restrict sensitive matters to authorized partners and teams.',
      },
      {
        label: 'Encrypted end-to-end',
        detail: 'Confidential documents remain protected at rest and in transit.',
      },
      {
        label: 'Audit-ready logging',
        detail: 'Maintain an immutable record of every view, edit, and export.',
      },
    ],
    statValue: '100%',
    statLabel: 'Audit trail visibility',
    visualTitle: 'Security & Governance Status',
    visualItems: [
      { title: 'Attorney-Client Privilege Lock', meta: '24 matters · Restricted access', status: 'Protected' },
      { title: 'Access Review & RBAC Policy', meta: 'Last verified today · Compliant', status: 'Verified' },
      { title: 'Encrypted Archive Sync', meta: 'Zero anomalies detected', status: 'Secure' },
    ],
  },
];

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const slide = SLIDES[step];
  const Icon = slide.icon;
  const isFirst = step === 0;
  const isLast = step === SLIDES.length - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete();
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (!isFirst) setStep((s) => s - 1);
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#070B14] text-slate-100">
      {/* Subtle architectural background grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #d4a853 1px, transparent 1px), linear-gradient(to bottom, #d4a853 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Ambient radial accents */}
      <div
        className="pointer-events-none fixed -top-40 left-1/2 h-[560px] w-[760px] -translate-x-1/2 rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(212,168,83,0.14) 0%, rgba(16,28,56,0.06) 50%, rgba(7,11,20,0) 75%)',
        }}
      />

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
        <div className="flex items-center gap-3">
          <CaseviaLogo size={38} />
          <div>
            <span className="font-display block text-lg font-semibold tracking-[0.18em] text-white">
              CASEVIA
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.26em] text-[#e5c986]/80">
              Legal Suite
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="rounded-full border border-slate-700/80 bg-slate-900/60 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-sm transition hover:border-[#d4a853]/60 hover:text-[#f5dda0]"
        >
          Skip tour
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-6 sm:px-10 lg:py-10">
        <div
          key={step}
          className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 animate-casevia-fade-up"
        >
          {/* Left Column: Purpose & Benefit Copy */}
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f5dda0]">
              <Sparkles className="h-3.5 w-3.5 text-[#d4a853]" />
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              {slide.title}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
              {slide.description}
            </p>

            {/* Benefit highlights */}
            <ul className="mt-8 space-y-4">
              {slide.highlights.map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#d4a853]" />
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Editorial Preview Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border border-[#d4a853]/20 bg-gradient-to-b from-[#121a2d]/95 to-[#0b1120]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8">
              {/* Top gold hairline accent */}
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#d4a853]/60 to-transparent" />

              {/* Card Header */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-800/90 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d4a853]/30 bg-[#d4a853]/10 text-[#f5dda0]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Casevia Workspace
                    </p>
                    <h2 className="text-base font-semibold text-white">
                      {slide.visualTitle}
                    </h2>
                  </div>
                </div>
                <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300 sm:inline-flex">
                  Live
                </span>
              </div>

              {/* Preview Items */}
              <div className="mt-5 space-y-3">
                {slide.visualItems.map((row) => (
                  <div
                    key={row.title}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-900/60 px-4 py-3.5 transition hover:border-[#d4a853]/30"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {row.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-400">
                        {row.meta}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/10 px-2.5 py-1 text-[11px] font-semibold text-[#f5dda0]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Key Impact Metric */}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#d4a853]/20 bg-[#d4a853]/[0.06] px-5 py-4">
                <div>
                  <p className="font-display text-3xl font-semibold text-[#f5dda0]">
                    {slide.statValue}
                  </p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.16em] text-slate-300">
                    {slide.statLabel}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4a853]/30 bg-[#070B14]/70 text-[#d4a853]">
                  <Users className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 px-6 pb-8 pt-4 sm:flex-row sm:px-10">
        {/* Progress Indicators */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Onboarding steps">
          {SLIDES.map((s, idx) => {
            const active = idx === step;
            return (
              <button
                key={s.eyebrow}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to step ${idx + 1}`}
                onClick={() => setStep(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-9 bg-gradient-to-r from-[#d4a853] to-[#f5dda0]'
                    : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            );
          })}
          <span className="ml-3 text-xs font-medium text-slate-400">
            {step + 1} / {SLIDES.length}
          </span>
        </div>

        {/* Navigation Buttons */}
        <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
          <button
            type="button"
            onClick={handleBack}
            disabled={isFirst}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c8963e] via-[#d4a853] to-[#e8c675] px-6 py-2.5 text-sm font-semibold text-[#070B14] shadow-[0_8px_28px_rgba(212,168,83,0.28)] transition hover:brightness-105 active:scale-[0.99] sm:flex-initial"
          >
            {isLast ? 'Get Started' : 'Continue'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
