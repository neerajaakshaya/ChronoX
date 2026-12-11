import { useEffect, useRef, useState } from 'react';
import { AlarmClock } from 'lucide-react';
import type { AlertState } from '../types/clock';
import { formatAlarmDisplay, pad } from '../utils/time';

interface AlarmCardProps {
  now: Date;
  is24Hour: boolean;
  onAlert: (alert: AlertState) => void;
}

export function AlarmCard({ now, is24Hour, onAlert }: AlarmCardProps) {
  const [alarmEnabled, setAlarmEnabled] = useState(false);
  const [alarmTime, setAlarmTime] = useState('07:00');
  const lastFiredMinuteKeyRef = useRef<string>('');

  useEffect(() => {
    if (!alarmEnabled || !alarmTime) return;

    const currentHHMM = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const minuteKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${currentHHMM}`;

    if (currentHHMM === alarmTime && lastFiredMinuteKeyRef.current !== minuteKey) {
      lastFiredMinuteKeyRef.current = minuteKey;
      onAlert({
        title: 'Alarm Triggered',
        message: `Alarm reached for ${formatAlarmDisplay(alarmTime, is24Hour)}.`,
        kind: 'alarm',
      });
    }
  }, [now, alarmEnabled, alarmTime, is24Hour, onAlert]);

  const handleTimeChange = (value: string) => {
    if (!value) return;
    setAlarmTime(value);
    lastFiredMinuteKeyRef.current = '';
  };

  const handleToggleAlarm = () => {
    setAlarmEnabled((prev) => !prev);
    lastFiredMinuteKeyRef.current = '';
  };

  const displayAlarm = formatAlarmDisplay(alarmTime, is24Hour);

  return (
    <article className="h-full p-6 rounded-[24px] backdrop-blur-xl chronox-glass flex flex-col justify-between gap-4">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <AlarmClock className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
          <h2 className="font-title text-[16px] leading-[24px] tracking-[0.1px] font-medium text-[var(--cx-text-strong)]">
            Alarm
          </h2>
        </div>
        <span
          className={`font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium uppercase ${
            alarmEnabled ? 'text-[#3B82F6]' : 'text-[var(--cx-text-muted)]'
          }`}
        >
          {alarmEnabled ? 'Armed' : 'Off'}
        </span>
      </header>

      <div className="flex flex-col gap-2">
        <div className="py-2 px-4 rounded-[16px] chronox-surface-low flex items-center justify-between gap-2">
          <span className="font-mono text-[28px] leading-[32px] tracking-[0.5px] font-semibold text-[var(--cx-text-strong)] tabular-nums">
            {displayAlarm}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={alarmEnabled}
            aria-label="Enable alarm"
            onClick={handleToggleAlarm}
            className={`w-12 h-7 rounded-full border border-[var(--cx-border-strong)] p-1 flex items-center transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] cursor-pointer shrink-0 ${
              alarmEnabled
                ? 'bg-[#2170E4]'
                : 'bg-[var(--cx-surface-highest)]'
            }`}
          >
            <span
              className={`w-5 h-5 rounded-full transition-transform duration-150 ease-out ${
                alarmEnabled
                  ? 'bg-white translate-x-5'
                  : 'bg-[var(--cx-text-muted)] translate-x-0'
              }`}
            />
          </button>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)]">
            Set Alarm Time
          </span>
          <input
            type="time"
            value={alarmTime}
            onChange={(e) => handleTimeChange(e.target.value)}
            aria-label="Alarm time"
            className="w-full px-4 py-1 rounded-[8px] chronox-surface-high text-[var(--cx-text-strong)] font-mono text-[12px] leading-[16px] font-medium focus:outline-none focus:border-[#3B82F6] tabular-nums"
          />
        </label>
      </div>

      <footer className="flex items-center justify-between gap-2">
        <span className="font-body text-[14px] leading-[20px] text-[var(--cx-text-muted)] truncate">
          {alarmEnabled ? `Active for ${displayAlarm}` : 'Alarm disabled'}
        </span>
        <button
          type="button"
          onClick={handleToggleAlarm}
          className="px-4 py-2 rounded-full bg-[#2170E4] text-white hover:bg-[#3B82F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium">
            {alarmEnabled ? 'Disable' : 'Arm Alarm'}
          </span>
        </button>
      </footer>
    </article>
  );
}
