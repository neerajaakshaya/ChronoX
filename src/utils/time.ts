export function pad(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

export function getIsoWeekNumber(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

export function formatUtcOffset(offsetMinutes: number): string {
  const total = -offsetMinutes;
  const sign = total >= 0 ? '+' : '-';
  const abs = Math.abs(total);
  const hrs = pad(Math.floor(abs / 60));
  const mins = pad(abs % 60);
  return `UTC${sign}${hrs}:${mins}`;
}

export function getLocalTimezoneShort(now: Date): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(now);
    const tzPart = parts.find((p) => p.type === 'timeZoneName');
    return tzPart?.value ?? '';
  } catch {
    return '';
  }
}

export function getZoneParts(
  now: Date,
  timeZone: string,
  is24Hour: boolean,
  fallbackAbbr: string
): { time: string; date: string; abbr: string } {
  try {
    const timeFmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !is24Hour,
    });
    const dateFmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    const zoneFmt = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'short',
    });

    const zoneParts = zoneFmt.formatToParts(now);
    const abbr = zoneParts.find((p) => p.type === 'timeZoneName')?.value ?? fallbackAbbr;

    return {
      time: timeFmt.format(now),
      date: dateFmt.format(now),
      abbr,
    };
  } catch {
    return {
      time: '--:--:--',
      date: '---',
      abbr: fallbackAbbr,
    };
  }
}

export function formatAlarmDisplay(hhmm: string, is24Hour: boolean): string {
  const parts = hhmm.split(':');
  const h = Number.parseInt(parts[0] ?? '0', 10) || 0;
  const m = Number.parseInt(parts[1] ?? '0', 10) || 0;
  if (is24Hour) {
    return `${pad(h)}:${pad(m)}`;
  }
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${pad(h12)}:${pad(m)} ${ampm}`;
}

export function playChime(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const nowTime = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, nowTime + idx * 0.14);
      gain.gain.setValueAtTime(0.001, nowTime + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.12, nowTime + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, nowTime + idx * 0.14 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(nowTime + idx * 0.14);
      osc.stop(nowTime + idx * 0.14 + 0.46);
    });

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 1200);
  } catch {
    // Ignore audio context errors when autoplay is blocked
  }
}
