import { useCallback, useEffect, useState } from 'react';
import { AlarmCard } from './components/AlarmCard';
import { AlertBanner } from './components/AlertBanner';
import { CountdownCard } from './components/CountdownCard';
import { DateBreakdownGrid } from './components/DateBreakdownGrid';
import { DigitalClockHero } from './components/DigitalClockHero';
import { Header } from './components/Header';
import { StopwatchCard } from './components/StopwatchCard';
import { WorldClockSection } from './components/WorldClockSection';
import type { AlertState, ThemeMode } from './types/clock';
import { pad, playChime } from './utils/time';

function getInitial24Hour(): boolean {
  try {
    return localStorage.getItem('chronox-24h') === 'true';
  } catch {
    return false;
  }
}

function getInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem('chronox-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [is24Hour, setIs24Hour] = useState<boolean>(getInitial24Hour);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [alert, setAlert] = useState<AlertState | null>(null);

  // Sync theme class on <html>
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('chronox-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Persist 12H/24H preference
  useEffect(() => {
    try {
      localStorage.setItem('chronox-24h', String(is24Hour));
    } catch {
      // Ignore storage errors
    }
  }, [is24Hour]);

  // Synchronized system clock tick aligned to exact second boundary
  useEffect(() => {
    let intervalId: number | undefined;
    const msUntilNextSecond = 1000 - (Date.now() % 1000);

    const timeoutId = window.setTimeout(() => {
      setNow(new Date());
      intervalId = window.setInterval(() => {
        setNow(new Date());
      }, 1000);
    }, msUntilNextSecond);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  // Track browser fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleToggleFormat = useCallback(() => {
    setIs24Hour((prev) => !prev);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    try {
      if (!document.fullscreenElement) {
        void document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        void document.exitFullscreen?.().catch(() => {});
      }
    } catch {
      // Ignore fullscreen errors inside restricted iframes
    }
  }, []);

  const handleTriggerAlert = useCallback((nextAlert: AlertState) => {
    setAlert(nextAlert);
    playChime();
  }, []);

  const handleDismissAlert = useCallback(() => {
    setAlert(null);
  }, []);

  const isoDateStamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

  return (
    <div className="relative min-h-screen chronox-backdrop flex flex-col justify-between px-4 py-6 sm:px-8 sm:py-8">
      <Header
        is24Hour={is24Hour}
        onToggleFormat={handleToggleFormat}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      <main className="w-full max-w-5xl mx-auto my-auto py-8 flex flex-col items-center gap-6 sm:gap-8">
        <AlertBanner alert={alert} onDismiss={handleDismissAlert} />

        <DigitalClockHero now={now} is24Hour={is24Hour} />

        <DateBreakdownGrid now={now} />

        <section
          id="tools-section"
          aria-label="ChronoX Tools"
          className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch"
        >
          <StopwatchCard />
          <CountdownCard onAlert={handleTriggerAlert} />
          <AlarmCard now={now} is24Hour={is24Hour} onAlert={handleTriggerAlert} />
        </section>

        <WorldClockSection now={now} is24Hour={is24Hour} />
      </main>

      <footer className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-[var(--cx-divider)] text-center sm:text-left">
        <p className="font-body text-[14px] leading-[20px] text-[var(--cx-text-muted)]">
          ChronoX · Synchronized to system clock
        </p>
        <p className="font-mono text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)] tabular-nums">
          {isoDateStamp}
        </p>
      </footer>
    </div>
  );
}
