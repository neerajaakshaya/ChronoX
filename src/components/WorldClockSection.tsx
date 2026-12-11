import { Globe } from 'lucide-react';
import type { WorldZone } from '../types/clock';
import { getZoneParts } from '../utils/time';

interface WorldClockSectionProps {
  now: Date;
  is24Hour: boolean;
}

const WORLD_ZONES: WorldZone[] = [
  { city: 'Hyderabad', country: 'India', timeZone: 'Asia/Kolkata', fallbackAbbr: 'IST' },
  { city: 'London', country: 'United Kingdom', timeZone: 'Europe/London', fallbackAbbr: 'GMT' },
  { city: 'New York', country: 'USA', timeZone: 'America/New_York', fallbackAbbr: 'EST' },
  { city: 'Tokyo', country: 'Japan', timeZone: 'Asia/Tokyo', fallbackAbbr: 'JST' },
  { city: 'Dubai', country: 'UAE', timeZone: 'Asia/Dubai', fallbackAbbr: 'GST' },
  { city: 'Sydney', country: 'Australia', timeZone: 'Australia/Sydney', fallbackAbbr: 'AEDT' },
];

export function WorldClockSection({ now, is24Hour }: WorldClockSectionProps) {
  return (
    <section
      id="world-clock-section"
      aria-label="World Clock"
      className="w-full flex flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#3B82F6]" aria-hidden="true" />
          <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-[var(--cx-text-strong)]">
            World Clock
          </h2>
        </div>
        <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)] uppercase">
          6 Global Zones
        </span>
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        {WORLD_ZONES.map((zone) => {
          const { time, date, abbr } = getZoneParts(
            now,
            zone.timeZone,
            is24Hour,
            zone.fallbackAbbr
          );
          return (
            <article
              key={zone.timeZone}
              className="h-full p-6 rounded-[24px] backdrop-blur-xl chronox-glass flex flex-col justify-between gap-4"
            >
              <header className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-title text-[20px] leading-[28px] font-medium text-[var(--cx-text-strong)]">
                    {zone.city}
                  </h3>
                  <p className="font-body text-[14px] leading-[20px] text-[var(--cx-text-muted)]">
                    {zone.country}
                  </p>
                </div>
                <span className="px-2 py-1 rounded-full chronox-surface-high font-mono text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-primary)] uppercase whitespace-nowrap shrink-0">
                  {abbr}
                </span>
              </header>

              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-[24px] sm:text-[26px] leading-[32px] tracking-[0.5px] font-semibold text-[var(--cx-text-strong)] tabular-nums">
                  {time}
                </p>
                <p className="font-body text-[14px] leading-[20px] text-[var(--cx-secondary)] whitespace-nowrap shrink-0">
                  {date}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
