import { AlarmClockCheck, BellRing, Hourglass } from 'lucide-react';
import type { AlertState } from '../types/clock';

interface AlertBannerProps {
  alert: AlertState | null;
  onDismiss: () => void;
}

export function AlertBanner({ alert, onDismiss }: AlertBannerProps) {
  if (!alert) return null;

  const Icon =
    alert.kind === 'alarm'
      ? AlarmClockCheck
      : alert.kind === 'timer'
        ? Hourglass
        : BellRing;

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="w-full p-4 sm:px-6 rounded-[24px] bg-[#6B38D4]/90 border border-[#D0BCFF]/60 backdrop-blur-xl shadow-2xl flex flex-wrap items-center justify-between gap-4"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-[#070B14]/40 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <div>
          <p className="font-title text-[16px] leading-[24px] font-medium text-white">
            {alert.title}
          </p>
          <p className="font-body text-[14px] leading-[20px] text-[#E9DFFF]">
            {alert.message}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className="px-6 py-2 rounded-full bg-[#2170E4] text-white hover:bg-[#3B82F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ADC6FF] transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0"
      >
        <span className="font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium">
          Dismiss
        </span>
      </button>
    </div>
  );
}
