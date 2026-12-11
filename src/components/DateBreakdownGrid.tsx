import { Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import { getIsoWeekNumber, pad } from '../utils/time';

interface DateBreakdownGridProps {
  now: Date;
}

export function DateBreakdownGrid({ now }: DateBreakdownGridProps) {
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' });
  const month = now.toLocaleDateString('en-US', { month: 'long' });
  const dayNum = pad(now.getDate());
  const year = now.getFullYear();
  const weekNum = getIsoWeekNumber(now);
  const quarter = Math.floor(now.getMonth() / 3) + 1;

  return (
    <section
      aria-label="Date breakdown"
      className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-stretch"
    >
      {/* Current Day Card */}
      <article className="h-full p-6 rounded-[24px] backdrop-blur-xl chronox-glass flex flex-col justify-between gap-2">
        <header className="flex items-center justify-between gap-4">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)] uppercase">
            Day of Week
          </span>
          <Calendar className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
        </header>
        <div>
          <p className="font-headline text-[24px] leading-[30px] font-semibold text-[var(--cx-text-strong)]">
            {weekday}
          </p>
          <p className="font-body text-[14px] leading-[20px] tracking-[0.15px] text-[var(--cx-text-muted)] tabular-nums">
            Week {weekNum}
          </p>
        </div>
      </article>

      {/* Current Date Card */}
      <article className="h-full p-6 rounded-[24px] backdrop-blur-xl chronox-glass flex flex-col justify-between gap-2">
        <header className="flex items-center justify-between gap-4">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)] uppercase">
            Date
          </span>
          <CalendarDays className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
        </header>
        <div>
          <p className="font-headline text-[24px] leading-[30px] font-semibold text-[var(--cx-text-strong)] tabular-nums">
            {dayNum}
          </p>
          <p className="font-body text-[14px] leading-[20px] tracking-[0.15px] text-[var(--cx-text-muted)] tabular-nums">
            Year {year}
          </p>
        </div>
      </article>

      {/* Current Month Card */}
      <article className="h-full p-6 rounded-[24px] backdrop-blur-xl chronox-glass flex flex-col justify-between gap-2">
        <header className="flex items-center justify-between gap-4">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)] uppercase">
            Month
          </span>
          <CalendarRange className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
        </header>
        <div>
          <p className="font-headline text-[24px] leading-[30px] font-semibold text-[var(--cx-text-strong)]">
            {month}
          </p>
          <p className="font-body text-[14px] leading-[20px] tracking-[0.15px] text-[var(--cx-text-muted)] tabular-nums">
            Quarter {quarter}
          </p>
        </div>
      </article>
    </section>
  );
}
