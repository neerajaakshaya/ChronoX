import { formatUtcOffset, getLocalTimezoneShort, pad } from '../utils/time';

interface DigitalClockHeroProps {
  now: Date;
  is24Hour: boolean;
}

export function DigitalClockHero({ now, is24Hour }: DigitalClockHeroProps) {
  const rawHours = now.getHours();
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());
  const ampm = rawHours >= 12 ? 'PM' : 'AM';
  const displayHours = is24Hour ? rawHours : rawHours % 12 || 12;

  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' });
  const month = now.toLocaleDateString('en-US', { month: 'long' });
  const dayNum = now.getDate();
  const year = now.getFullYear();

  const tzShort = getLocalTimezoneShort(now);
  const utcOffset = formatUtcOffset(now.getTimezoneOffset());
  const timezoneLabel = tzShort ? `${tzShort} · ${utcOffset}` : utcOffset;

  return (
    <section
      id="clock-section"
      aria-label="Digital Clock Display"
      className="w-full p-6 sm:p-12 rounded-[32px] backdrop-blur-xl chronox-glass flex flex-col items-center text-center gap-6"
    >
      {/* Status & Timezone Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full chronox-surface-high">
          <span className="w-2 h-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-primary)] uppercase">
            Live Local Time
          </span>
        </span>
        <span className="px-4 py-1 rounded-full chronox-surface-low font-mono text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-secondary)] uppercase">
          {timezoneLabel}
        </span>
      </div>

      {/* Center Time Readout: Hours, Minutes, Seconds + AM/PM */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 py-2">
        <div className="flex items-center justify-center gap-1 sm:gap-2 tabular-nums">
          <span className="font-display text-[64px] leading-[68px] sm:text-[128px] sm:leading-[128px] tracking-[-1px] sm:tracking-[-2px] font-semibold text-[var(--cx-text-strong)]">
            {pad(displayHours)}:{minutes}
          </span>
          <span
            className="font-display text-[36px] leading-[42px] sm:text-[64px] sm:leading-[68px] font-semibold text-[#3B82F6] colon-breath"
            aria-hidden="true"
          >
            :
          </span>
          <span
            key={seconds}
            className="font-mono text-[28px] leading-[34px] sm:text-[64px] sm:leading-[68px] tracking-[-0.25px] sm:tracking-[-1px] font-semibold text-[var(--cx-primary)] tabular-nums digit-tick"
          >
            {seconds}
          </span>
        </div>

        {/* AM / PM Indicator Badge */}
        {!is24Hour && (
          <div className="flex sm:flex-col items-center justify-center gap-1 px-4 py-2 rounded-[16px] chronox-surface-high">
            <span className="font-headline text-[24px] leading-[30px] font-semibold text-[var(--cx-text-strong)] uppercase tracking-wider">
              {ampm}
            </span>
            <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-secondary)] uppercase">
              Meridiem
            </span>
          </div>
        )}
      </div>

      {/* Subtle Divider */}
      <div className="w-full max-w-md h-px bg-[var(--cx-divider)]" aria-hidden="true" />

      {/* Full Date Summary Line */}
      <p className="font-title text-[20px] leading-[28px] font-medium text-[var(--cx-text-surface)] text-balance">
        {weekday}, {month} {dayNum}, {year}
      </p>
    </section>
  );
}
