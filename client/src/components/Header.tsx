import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/contexts/ThemeContext';
import TravelClock, { ADDITIONAL_WORLD_CLOCKS, EGYPT_CLOCK } from './TravelClock';

/**
 * Direction artistique : en-tête lumineux, précis et premium, enrichi d’un contrôle
 * de thème discret mais immédiatement identifiable, sans encombrer la navigation.
 */

interface HeaderProps {
  onReserveClick?: () => void;
}

const ACCENT_CYCLE_START = Date.UTC(2026, 10, 4);

function applyDailyAccent() {
  const elapsedDays = Math.floor((Date.now() - ACCENT_CYCLE_START) / (24 * 60 * 60 * 1000));
  document.documentElement.dataset.siteAccent = elapsedDays % 2 === 1 ? 'orange' : 'palm';
}

export default function Header({ onReserveClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [themePreview, setThemePreview] = useState<'light' | 'dark' | null>(null);
  const { theme, toggleTheme } = useTheme();
  const isDarkTheme = theme === 'dark';

  useEffect(() => {
    applyDailyAccent();
    const timer = window.setInterval(applyDailyAccent, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleThemeToggle = () => {
    const nextTheme = isDarkTheme ? 'light' : 'dark';
    setThemePreview(nextTheme);
    toggleTheme?.();
    window.setTimeout(() => setThemePreview(null), 900);
  };

  useEffect(() => {
    const handleThemeShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable = target?.matches('input, textarea, select, [contenteditable="true"]');

      if (!isEditable && event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 't') {
        event.preventDefault();
        handleThemeToggle();
      }
    };

    window.addEventListener('keydown', handleThemeShortcut);
    return () => window.removeEventListener('keydown', handleThemeShortcut);
  }, [isDarkTheme, toggleTheme]);

  const navItems = [
    { label: 'International', href: '#international' },
    { label: 'Maroc', href: '#maroc' },
    { label: 'Spirituel', href: '#spirituel' },
    { label: 'Contact', href: '#reservation-form' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#FFB347]/45 bg-gradient-to-r from-[#FFF1DF] via-[#E7F8FF] to-[#FFF1DF] shadow-sm backdrop-blur-md dark:from-[#173B5A] dark:via-[#185A7A] dark:to-[#173B5A]">
      <div className="container mx-auto px-4 py-3">
        <div className="grid min-h-[72px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 md:grid-cols-[auto_minmax(0,1fr)_auto_auto] md:grid-rows-[auto_auto] lg:gap-5">
          {/* Logo */}
          <a href="#" className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-90" aria-label="Dehbi Voyages — Maroc">
            <img
              src="/manus-storage/dehbi-voyages-logo_d65e39fd.png"
              alt="Dehbi Voyages Logo"
              className="h-16 w-auto"
            />
            <span className="inline-flex h-5 w-8 items-center justify-center rounded-sm bg-[#c1272d] shadow-sm ring-1 ring-black/5" aria-label="Drapeau du Maroc" role="img">
              <span className="text-[13px] leading-none text-[#006233]" aria-hidden="true">★</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden min-w-0 justify-self-center md:flex items-center gap-4 whitespace-nowrap lg:gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-primary hover:text-primary/80 transition-colors font-bold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Theme toggle: own desktop column, with a persistent state label. */}
          <div className="theme-toggle-control hidden items-center gap-2 rounded-full border border-[#FFB347]/40 bg-white/60 px-2 py-1.5 text-muted-foreground shadow-sm md:flex dark:bg-[#0E4059]/70">
            <Sun size={15} aria-hidden="true" className={isDarkTheme ? 'opacity-45' : 'text-[#FF8C42]'} />
            <Switch
              checked={isDarkTheme}
              onCheckedChange={handleThemeToggle}
              aria-label={isDarkTheme ? 'Activer le mode clair' : 'Activer le mode sombre'}
              title="Basculez aussi avec Maj + T"
              className="theme-toggle-switch h-5 w-9 data-[state=checked]:bg-[#6BFF42] data-[state=unchecked]:bg-[#FF8C42]"
            />
            <Moon size={15} aria-hidden="true" className={isDarkTheme ? 'text-[#6BFF42]' : 'opacity-45'} />
            <span className={`hidden rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] lg:inline ${isDarkTheme ? 'bg-[#6BFF42]/15 text-[#BFFFAE]' : 'bg-[#FF8C42]/15 text-[#d86d2d]'}`}>
              {isDarkTheme ? 'Nuit' : 'Clair'}
            </span>
          </div>

          {/* Dedicated clock column: kept separate from navigation and CTA to prevent overlap */}
          <div className="hidden min-w-0 justify-self-center border-t border-[#FFB347]/30 pt-2 md:col-span-4 md:row-start-2 md:flex md:w-full md:justify-center dark:border-[#9BDCF8]/30">
            <div className="w-full max-w-[980px] overflow-hidden rounded-2xl border border-[#2F6B4F]/35 shadow-lg shadow-[#2F6B4F]/20 ring-1 ring-[#FF8C42]/20">
              <div className="flex h-9 items-center justify-center gap-3 border-b border-[#2F6B4F]/25 bg-[#CDEFFD] px-4 text-[#073B5C]" aria-label="Habillage supérieur Dehbi Voyages">
                <span className="hidden h-px w-16 bg-[#2F6B4F]/45 sm:block" aria-hidden="true" />
                <img src="/manus-storage/dehbi-voyages-logo_d65e39fd.png" alt="Dehbi Voyages" className="h-7 w-auto object-contain" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#073B5C]">DEHBI VOYAGES</span>
                <span className="hidden h-px w-16 bg-[#2F6B4F]/45 sm:block" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-2 items-stretch">
                <TravelClock className="w-full md:my-0 md:rounded-none md:border-0 md:shadow-none md:ring-0" joined />
                <TravelClock className="w-full md:my-0 md:rounded-none md:border-0 md:shadow-none md:ring-0" worldClocks={ADDITIONAL_WORLD_CLOCKS} palm joined primaryClock={EGYPT_CLOCK} />
              </div>
            </div>
          </div>

          {/* Dedicated desktop CTA column */}
          <button className="btn-primary hidden shrink-0 md:col-start-4 md:row-start-1 md:block" onClick={onReserveClick}>
            Réserver
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="theme-toggle-mobile inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-foreground transition hover:bg-accent/20 focus:outline-none focus:ring-2 focus:ring-[#6BFF42] md:hidden"
            onClick={handleThemeToggle}
            aria-label={isDarkTheme ? 'Activer le mode clair' : 'Activer le mode sombre'}
            title={`${isDarkTheme ? 'Mode clair' : 'Mode sombre'} — raccourci Maj + T`}
          >
            {isDarkTheme ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-foreground transition hover:bg-accent/20 focus:outline-none focus:ring-2 focus:ring-[#6BFF42] md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-primary hover:text-primary/80 transition-colors font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center justify-between rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm font-semibold text-foreground">
              <span className="flex items-center gap-2">{isDarkTheme ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />} {isDarkTheme ? 'Mode nuit actif' : 'Mode clair actif'}</span>
              <Switch
                checked={isDarkTheme}
                onCheckedChange={handleThemeToggle}
                aria-label={isDarkTheme ? 'Activer le mode clair' : 'Activer le mode sombre'}
                className="h-5 w-9 data-[state=checked]:bg-[#6BFF42] data-[state=unchecked]:bg-[#FF8C42]"
              />
            </div>
            <div className="grid gap-3">
              <TravelClock className="w-full justify-center" />
              <TravelClock className="w-full justify-center" worldClocks={ADDITIONAL_WORLD_CLOCKS} palm />
            </div>
            <button className="btn-primary w-full" onClick={onReserveClick}>
              Réserver
            </button>
          </nav>
        )}
      </div>

      {themePreview && (
        <>
          <div aria-hidden="true" className={`theme-transition-preview theme-transition-preview-${themePreview}`} />
          <div role="status" className="theme-preview-toast fixed right-5 top-[88px] z-[60] flex items-center gap-3 rounded-2xl border border-[#6BFF42]/50 bg-[#10213F]/95 px-4 py-3 text-sm font-semibold text-[#F8F4EA] shadow-xl shadow-black/30 backdrop-blur-md">
            {themePreview === 'dark' ? <Moon size={18} className="text-[#BFFFAE]" aria-hidden="true" /> : <Sun size={18} className="text-[#FFB27D]" aria-hidden="true" />}
            <span><span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#BFFFAE]">Aperçu du thème</span>{themePreview === 'dark' ? 'Mode nuit activé' : 'Mode clair activé'}</span>
          </div>
        </>
      )}
    </header>
  );
}
