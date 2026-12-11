import { useState } from 'react';
import {
  ArrowLeftRight,
  Clock,
  Maximize,
  Menu,
  Minimize,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import type { ThemeMode } from '../types/clock';

interface HeaderProps {
  is24Hour: boolean;
  onToggleFormat: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const NAV_LINKS = [
  { href: '#clock-section', label: 'Clock' },
  { href: '#tools-section', label: 'Tools' },
  { href: '#world-clock-section', label: 'World Clock' },
];

export function Header({
  is24Hour,
  onToggleFormat,
  theme,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full max-w-5xl mx-auto flex flex-col gap-2">
      <div className="w-full flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-[12px] chronox-surface-high flex items-center justify-center shadow-lg">
            <Clock className="w-5 h-5 text-[#3B82F6]" aria-hidden="true" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-headline text-[24px] leading-[30px] font-semibold text-[var(--cx-text-strong)] tracking-tight whitespace-nowrap">
              ChronoX
            </span>
            <span className="hidden lg:inline font-label text-[12px] leading-[16px] tracking-[0.5px] font-medium text-[var(--cx-text-muted)] uppercase whitespace-nowrap">
              Precision Clock
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[var(--cx-surface-glass)] border border-[var(--cx-border)] backdrop-blur-md"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium text-[var(--cx-text-surface)] hover:text-[var(--cx-text-strong)] hover:bg-[var(--cx-surface-high)] transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleFormat}
            aria-pressed={is24Hour}
            className="shrink-0 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full chronox-surface-high text-[var(--cx-text-surface)] hover:border-[#3B82F6]/70 hover:text-[var(--cx-text-strong)] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] transition-all duration-150 ease-out backdrop-blur-md cursor-pointer whitespace-nowrap"
          >
            <ArrowLeftRight className="w-4 h-4 text-[#3B82F6]" aria-hidden="true" />
            <span className="font-label text-[14px] leading-[20px] tracking-[0.25px] font-medium">
              {is24Hour ? '24H Mode' : '12H Mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'light'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full chronox-surface-high text-[var(--cx-text-surface)] hover:border-[#3B82F6]/70 hover:text-[var(--cx-text-strong)] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] transition-all duration-150 ease-out backdrop-blur-md cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-[var(--cx-secondary)]" aria-hidden="true" />
            ) : (
              <Moon className="w-5 h-5 text-[var(--cx-secondary)]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Toggle fullscreen'}
            aria-pressed={isFullscreen}
            className="hidden sm:inline-flex w-10 h-10 items-center justify-center rounded-full chronox-surface-high text-[var(--cx-text-surface)] hover:border-[#8B5CF6]/70 hover:text-[var(--cx-text-strong)] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8B5CF6] transition-all duration-150 ease-out backdrop-blur-md cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Maximize className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-full chronox-surface-high text-[var(--cx-text-surface)] hover:border-[#3B82F6]/70 hover:text-[var(--cx-text-strong)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] transition-colors duration-150 ease-out backdrop-blur-md cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden w-full p-2 rounded-[24px] bg-[var(--cx-surface-glass)] border border-[var(--cx-border)] backdrop-blur-xl flex flex-wrap items-center justify-around gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-1.5 rounded-full font-label text-[14px] leading-[20px] font-medium text-[var(--cx-text-surface)] hover:text-[var(--cx-text-strong)] hover:bg-[var(--cx-surface-high)] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
