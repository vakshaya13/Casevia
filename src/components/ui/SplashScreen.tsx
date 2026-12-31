import React, { useEffect, useState } from 'react';
import { CaseviaLogo } from './CaseviaLogo';

interface SplashScreenProps {
  onFinish: () => void;
  durationMs?: number;
}

const STATUS_STEPS = [
  'Initializing secure workspace…',
  'Verifying legal compliance vault…',
  'Preparing Casevia suite…',
];

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  durationMs = 2800,
}) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const handleDismiss = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onFinish, 520);
  };

  useEffect(() => {
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);

      if (elapsed < durationMs) {
        frameId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(onFinish, 520);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [durationMs, onFinish]);

  const statusIndex =
    progress < 38 ? 0 : progress < 78 ? 1 : 2;

  return (
    <div
      role="status"
      aria-label="Loading Casevia"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#070B14] text-white transition-all duration-500 ease-out ${
        exiting ? 'pointer-events-none scale-[1.015] opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle architectural background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #d4a853 1px, transparent 1px), linear-gradient(to bottom, #d4a853 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Ambient radial gold glow behind emblem */}
      <div
        className="pointer-events-none absolute h-[460px] w-[460px] rounded-full animate-casevia-glow-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(212,168,83,0.16) 0%, rgba(16,28,56,0.08) 48%, rgba(7,11,20,0) 72%)',
        }}
      />

      {/* Corner hairline accents for a refined editorial feel */}
      <div className="pointer-events-none absolute left-6 top-6 h-8 w-8 border-l border-t border-[#d4a853]/30" />
      <div className="pointer-events-none absolute right-6 top-6 h-8 w-8 border-r border-t border-[#d4a853]/30" />
      <div className="pointer-events-none absolute bottom-6 left-6 h-8 w-8 border-b border-l border-[#d4a853]/30" />
      <div className="pointer-events-none absolute bottom-6 right-6 h-8 w-8 border-b border-r border-[#d4a853]/30" />

      {/* Center brand lockup */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="animate-casevia-scale-in mb-7 drop-shadow-[0_12px_36px_rgba(212,168,83,0.22)]">
          <CaseviaLogo size={104} />
        </div>

        <h1
          className="font-display animate-casevia-fade-up text-4xl font-semibold tracking-[0.22em] text-white opacity-0 sm:text-5xl"
          style={{ animationDelay: '180ms' }}
        >
          CASEVIA
        </h1>

        <div
          className="my-4 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#d4a853] to-transparent opacity-0 animate-casevia-draw-line sm:w-60"
          style={{ animationDelay: '320ms' }}
        />

        <p
          className="animate-casevia-fade-up text-[11px] font-medium uppercase tracking-[0.32em] text-[#e5c986]/90 opacity-0 sm:text-xs"
          style={{ animationDelay: '420ms' }}
        >
          Legal Intelligence &amp; Case Management
        </p>

        {/* Minimal loading indicator */}
        <div
          className="animate-casevia-fade-up mt-12 w-56 opacity-0 sm:w-64"
          style={{ animationDelay: '520ms' }}
        >
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9e7328] via-[#d4a853] to-[#f5dda0] transition-[width] duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-[11px] font-medium tracking-wide text-slate-400">
            {STATUS_STEPS[statusIndex]}
          </p>
        </div>
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={handleDismiss}
        className="absolute bottom-8 right-8 z-10 rounded-full border border-slate-700/80 bg-slate-900/50 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-sm transition hover:border-[#d4a853]/60 hover:text-[#f5dda0]"
      >
        Skip
      </button>

      {/* Footer note */}
      <div className="pointer-events-none absolute bottom-8 left-8 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
        Confidential · Encrypted
      </div>
    </div>
  );
};
