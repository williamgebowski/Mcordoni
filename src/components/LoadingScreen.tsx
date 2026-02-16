import { useEffect, useMemo, useRef, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { BRAND_NAME, BRAND_TAGLINE } from "@/config/brand";

type LoadingScreenProps = {
  durationMs?: number;
  onFinish: () => void;
};

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function LoadingScreen({ durationMs = 3000, onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }, []);

  useEffect(() => {
    const effectiveDuration = prefersReducedMotion ? 900 : durationMs;

    const tick = (now: number) => {
      if (startRef.current == null) startRef.current = now;
      const elapsed = now - startRef.current;
      const t = Math.min(1, elapsed / effectiveDuration);
      const eased = prefersReducedMotion ? t : easeOutCubic(t);
      const next = Math.round(eased * 100);
      setProgress(next);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      // settle then exit
      window.setTimeout(() => {
        setIsExiting(true);
        window.setTimeout(() => {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
          onFinish();
        }, 380);
      }, prefersReducedMotion ? 80 : 180);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [durationMs, onFinish, prefersReducedMotion]);

  return (
    <div
      className={
        "fixed inset-0 z-[100] flex items-center justify-center overflow-hidden " +
        "bg-[hsl(var(--lux-bg))] text-[hsl(var(--lux-fg))] " +
        "transition-all duration-500 " +
        (isExiting ? "opacity-0 blur-[2px] scale-[1.01]" : "opacity-100 blur-0 scale-100")
      }
      aria-busy={!isExiting}
      role="status"
      aria-label="Carregando"
    >
      {/* subtle texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "var(--lux-noise)" }} />

      {/* vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, hsl(var(--lux-bg) / 0.35) 70%, hsl(var(--lux-bg) / 0.65) 100%)",
        }}
      />

      <div className="relative w-full max-w-[680px] px-6">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8">
            <div className="font-display text-3xl sm:text-4xl tracking-tight">{BRAND_NAME}</div>
            <div className="mt-2 font-accent text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[hsl(var(--lux-muted))]">
              {BRAND_TAGLINE}
            </div>
            <div className="mx-auto mt-5 h-px w-28 bg-[hsl(var(--lux-gold)/0.85)]" />
          </div>

          {/* blueprint */}
          <div className="mb-8 w-full">
            <div className="mx-auto w-full max-w-[520px] rounded-xl border border-[hsl(var(--lux-line))] bg-[hsl(var(--lux-panel))] p-5 sm:p-6">
              <svg
                viewBox="0 0 640 240"
                className={
                  "mx-auto block h-[140px] w-full text-[hsl(var(--lux-gold)/0.85)] " +
                  (prefersReducedMotion ? "" : "[&_path]:animate-[lux-draw_1.8s_var(--ease-wood-grain)_infinite]")
                }
                aria-hidden="true"
              >
                {/* outer module */}
                <path
                  d="M120 48 H520 V192 H120 Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                  strokeDasharray="900"
                  strokeDashoffset={prefersReducedMotion ? 0 : 900}
                />
                {/* shelves */}
                <path
                  d="M120 112 H520"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="520"
                  strokeDashoffset={prefersReducedMotion ? 0 : 520}
                />
                <path
                  d="M320 48 V192"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="520"
                  strokeDashoffset={prefersReducedMotion ? 0 : 520}
                />
                {/* measurement ticks */}
                <path
                  d="M120 32 V40 M520 32 V40 M160 192 V200 M480 192 V200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeDasharray="160"
                  strokeDashoffset={prefersReducedMotion ? 0 : 160}
                />
                {/* corner nodes */}
                <g fill="currentColor" opacity={prefersReducedMotion ? 1 : 0.9}>
                  <circle cx="120" cy="48" r="2" />
                  <circle cx="520" cy="48" r="2" />
                  <circle cx="120" cy="192" r="2" />
                  <circle cx="520" cy="192" r="2" />
                </g>
              </svg>
            </div>
          </div>

          {/* progress */}
          <div className="w-full max-w-[520px]">
            <div className="flex items-end justify-between">
              <div className="font-accent text-[11px] uppercase tracking-[0.24em] text-[hsl(var(--lux-muted))]">
                Preparando experiência
              </div>
              <div className="font-display text-3xl tracking-tight text-[hsl(var(--lux-fg))]">
                {progress}
                <span className="text-[hsl(var(--lux-muted))]">%</span>
              </div>
            </div>

            <div className="mt-3">
              <Progress
                value={progress}
                className="h-[2px] bg-[hsl(var(--lux-line))] [&_[data-slot=progress-indicator]]:bg-[hsl(var(--lux-gold))]"
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[hsl(var(--lux-muted))]">
              <span className="inline-block h-[1px] w-10 bg-[hsl(var(--lux-line))]" />
              <span className="font-accent uppercase tracking-[0.22em]">Marcenaria sob medida</span>
              <span className="inline-block h-[1px] w-10 bg-[hsl(var(--lux-line))]" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes lux-draw {
          0% { stroke-dashoffset: 900; opacity: .35; }
          35% { opacity: .9; }
          60% { stroke-dashoffset: 0; opacity: .95; }
          100% { stroke-dashoffset: 0; opacity: .35; }
        }
      `}</style>
    </div>
  );
}
