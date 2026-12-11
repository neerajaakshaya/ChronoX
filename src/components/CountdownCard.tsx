import { useEffect, useRef, useState } from 'react';
import { Hourglass } from 'lucide-react';
import type { AlertState, ToolStatus } from '../types/clock';
import { pad } from '../utils/time';

interface CountdownCardProps {
  onAlert: (alert: AlertState) => void;
}

function clampInt(raw: string, max: number): number {
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.min(max, parsed));
}

export function CountdownCard({ onAlert }: CountdownCardProps) {
  const [hoursInput, setHoursInput] = useState(0);
  const [minutesInput, setMinutesInput] = useState(5);
  const [secondsInput, setSecondsInput] = useState(0);

  const [running, setRunning] = useState(false);
  const [remainingMs, setRemainingMs] = useState(5 * 60 * 1000);
  const [status, setStatus] = useState<ToolStatus>('Ready');

  const endTimeRef = useRef<number>(0);

  const computeInputsMs = (h = hoursInput, m = minutesInput, s = secondsInput) =>
    (h * 3600 + m * 60 + s) * 1000;

  useEffect(() => {
    if (!running) return;

    const id = window.setInterval(() => {
      const left = endTimeRef.current - Date.now();
      if (left <= 0) {
        window.clearInterval(id);
        setRunning(false);
        setRemainingMs(0);
        setStatus('Done');
        onAlert({
          title: 'Countdown Complete',
          message: 'Your countdown timer has finished.',
          kind: 'timer',
        });
      } else {
        setRemainingMs(left);
      }
    }, 100);

    return () => {
      window.clearInterval(id);
    };
  }, [running, onAlert]);

  const handleInputChange = (field: 'h' | 'm' | 's', value: string) => {
    const nextH = field === 'h' ? clampInt(value, 99) : hoursInput;
    const nextM = field === 'm' ? clampInt(value, 59) : minutesInput;
    const nextS = field === 's' ? clampInt(value, 59) : secondsInput;

    if (field === 'h') setHoursInput(nextH);
    if (field === 'm') setMinutesInput(nextM);
    if (field === 's') setSecondsInput(nextS);

    if (!running) {
      setRemainingMs(computeInputsMs(nextH, nextM, nextS));
      if (status === 'Done' || status === 'Paused') {
        setStatus('Ready');
      }
    }
  };

  const handleToggle = () => {
    if (!running) {
      const baseMs = remainingMs > 0 ? remainingMs : computeInputsMs();
      if (baseMs <= 0) {
        onAlert({
          title: 'Set Timer Duration',
          message: 'Enter hours, minutes, or seconds greater than zero.',
          kind: 'info',
        });
        return;
      }
      setRemainingMs(baseMs);
      endTimeRef.current = Date.now() + baseMs;
      setRunning(true);
      setStatus('Running');
    } else {
      const left = Math.max(0, endTimeRef.current - Date.now());
      setRemainingMs(left);
      setRunning(false);
      setStatus('Paused');
    }
  };

  const handleReset = () => {
    setRunning(false);
    setRemainingMs(computeInputsMs());
    setStatus('Ready');
  };

  const totalSeconds = Math.ceil(Math.max(0, remainingMs) / 1000);
  const dispHrs = Math.floor(totalSeconds / 3600);
  const dispMins = Math.floor((totalSeconds % 3600) / 60);
  const dispSecs = totalSeconds % 60;

  const statusColorClass =
    status === 'Running'
      ? 'text-[#8B5CF6]'
      : status === 'Paused'
        ? 'text-[var(--cx-secondary)]'
        : status === 'Done'
          ? 'text-[#3B82F6]'
          : 'text-[var(--cx-text-muted)]';

  const buttonLabel = running
    ? 'Pause'
    : status === 'Paused'
      ? 'Resume'
      : 'Start';

  return (
    <article className="h-full p-6 rounded-[24px] backdrop-blur-xl chronox-glass flex flex-col justify-between gap-4">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Hourglass className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
          <h2 className="font-title text-[16px] leading-[24px] tracking-[0.1px] font-medium text-[var(--cx-text-strong)]">
            Countdown
          </h2>
        </div>
        <span
          className={`font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase ${statusColorClass}`}
        >
          {status}
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <div className="py-2 px-4 rounded-[16px] chronox-surface-low flex items-center justify-center tabular-nums">
          <span className="font-mono text-[28px] leading-[32px] tracking-[0.5px] font-semibold text-[var(--cx-text-strong)]">
            {pad(dispHrs)}:{pad(dispMins)}:{pad(dispSecs)}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1">
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)]">
              Hrs
            </span>
            <input
              type="number"
              min={0}
              max={99}
              value={hoursInput}
              disabled={running}
              onChange={(e) => handleInputChange('h', e.target.value)}
              aria-label="Countdown hours"
              className="w-full px-2 py-1 rounded-[8px] chronox-surface-high text-[var(--cx-text-strong)] font-mono text-[12px] leading-[16px] font-medium text-center focus:outline-none focus:border-[#8B5CF6] disabled:opacity-60 tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)]">
              Min
            </span>
            <input
              type="number"
              min={0}
              max={59}
              value={minutesInput}
              disabled={running}
              onChange={(e) => handleInputChange('m', e.target.value)}
              aria-label="Countdown minutes"
              className="w-full px-2 py-1 rounded-[8px] chronox-surface-high text-[var(--cx-text-strong)] font-mono text-[12px] leading-[16px] font-medium text-center focus:outline-none focus:border-[#8B5CF6] disabled:opacity-60 tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)]">
              Sec
            </span>
            <input
              type="number"
              min={0}
              max={59}
              value={secondsInput}
              disabled={running}
              onChange={(e) => handleInputChange('s', e.target.value)}
              aria-label="Countdown seconds"
              className="w-full px-2 py-1 rounded-[8px] chronox-surface-high text-[var(--cx-text-strong)] font-mono text-[12px] leading-[16px] font-medium text-center focus:outline-none focus:border-[#8B5CF6] disabled:opacity-60 tabular-nums"
            />
          </label>
        </div>
      </div>

      <footer className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggle}
          className="flex-1 px-4 py-2 rounded-full bg-[#6B38D4] text-white hover:bg-[#8B5CF6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8B5CF6] transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap"
        >
          <span className="font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium">
            {buttonLabel}
          </span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 rounded-full chronox-surface-high text-[var(--cx-text-surface)] hover:border-[#8B5CF6]/70 hover:text-[var(--cx-text-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8B5CF6] transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium">
            Reset
          </span>
        </button>
      </footer>
    </article>
  );
}
