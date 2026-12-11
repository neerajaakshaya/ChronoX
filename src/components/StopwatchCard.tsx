import { useEffect, useRef, useState } from 'react';
import { Timer } from 'lucide-react';
import type { ToolStatus } from '../types/clock';
import { pad } from '../utils/time';

export function StopwatchCard() {
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [status, setStatus] = useState<ToolStatus>('Ready');

  const lastTickRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(0);

  useEffect(() => {
    if (!running) return;

    lastTickRef.current = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      accumulatedRef.current += delta;
      setElapsedMs(accumulatedRef.current);
    }, 16);

    return () => {
      window.clearInterval(id);
    };
  }, [running]);

  const handleToggle = () => {
    if (!running) {
      setRunning(true);
      setStatus('Running');
    } else {
      const delta = Date.now() - lastTickRef.current;
      accumulatedRef.current += delta;
      setElapsedMs(accumulatedRef.current);
      setRunning(false);
      setStatus('Paused');
    }
  };

  const handleReset = () => {
    setRunning(false);
    accumulatedRef.current = 0;
    setElapsedMs(0);
    setStatus('Ready');
  };

  const totalSeconds = Math.floor(elapsedMs / 1000);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const centis = Math.floor((elapsedMs % 1000) / 10);

  const statusColorClass =
    status === 'Running'
      ? 'text-[#3B82F6]'
      : status === 'Paused'
        ? 'text-[var(--cx-secondary)]'
        : 'text-[var(--cx-text-muted)]';

  const buttonLabel = running ? 'Pause' : elapsedMs > 0 ? 'Resume' : 'Start';

  return (
    <article className="h-full p-6 rounded-[24px] backdrop-blur-xl chronox-glass flex flex-col justify-between gap-4">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Timer className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
          <h2 className="font-title text-[16px] leading-[24px] tracking-[0.1px] font-medium text-[var(--cx-text-strong)]">
            Stopwatch
          </h2>
        </div>
        <span
          className={`font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase ${statusColorClass}`}
        >
          {status}
        </span>
      </header>

      <div className="py-2 px-4 rounded-[16px] chronox-surface-low flex items-baseline justify-center gap-1 tabular-nums">
        <span className="font-mono text-[28px] leading-[32px] tracking-[0.5px] font-semibold text-[var(--cx-text-strong)]">
          {pad(hrs)}:{pad(mins)}:{pad(secs)}
        </span>
        <span className="font-mono text-[16px] leading-[24px] font-medium text-[#3B82F6]">
          .{pad(centis)}
        </span>
      </div>

      <footer className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggle}
          className="flex-1 px-4 py-2 rounded-full bg-[#2170E4] text-white hover:bg-[#3B82F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap"
        >
          <span className="font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium">
            {buttonLabel}
          </span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 rounded-full chronox-surface-high text-[var(--cx-text-surface)] hover:border-[#3B82F6]/70 hover:text-[var(--cx-text-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium">
            Reset
          </span>
        </button>
      </footer>
    </article>
  );
}
