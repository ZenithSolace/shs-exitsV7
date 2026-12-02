import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppRoute } from '../types/directory';
import { buildRouteHash } from '../utils/directory';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenQuickSearch: () => void;
  onStartExplore: () => void;
}

const IOS_TAP = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 28,
};

export function Header({
  currentRoute,
  onNavigate,
  onOpenQuickSearch,
  onStartExplore,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const isActive = (
    target: 'home' | 'strands' | 'universities' | 'tesda' | 'about',
  ) => {
    if (target === 'home') return currentRoute.view === 'home';
    if (target === 'strands') {
      return (
        currentRoute.view === 'strands' ||
        currentRoute.view === 'strand-programs' ||
        currentRoute.view === 'program-detail'
      );
    }
    if (target === 'universities') return currentRoute.view === 'universities';
    if (target === 'tesda') return currentRoute.view === 'tesda';
    if (target === 'about') return currentRoute.view === 'about';
    return false;
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const navItems: Array<{
    key: 'home' | 'strands' | 'universities' | 'tesda' | 'about';
    label: string;
    route: AppRoute;
  }> = [
    { key: 'home', label: t.nav.home, route: { view: 'home' } },
    { key: 'strands', label: t.nav.tracks, route: { view: 'strands' } },
    {
      key: 'universities',
      label: t.nav.schools,
      route: { view: 'universities' },
    },
    { key: 'tesda', label: t.nav.tesda, route: { view: 'tesda' } },
    { key: 'about', label: t.nav.about, route: { view: 'about' } },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#D99B00]/25 bg-[#5C3A21] text-white shadow-[0_6px_22px_rgba(35,23,16,0.18)]">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-2.5 sm:gap-5 px-3 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href={buildRouteHash({ view: 'home' })}
          onClick={(e) => handleLinkClick(e, { view: 'home' })}
          className="font-display text-base sm:text-lg font-bold tracking-[-0.03em] text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#F4B400]"
        >
          SHS Exit
        </a>

        {/* Inline Top Search Bar inside Brown Header (both Mobile & Desktop) */}
        <button
          type="button"
          onClick={onOpenQuickSearch}
          aria-label={t.nav.searchPlaceholder}
          className="flex min-h-[36px] flex-1 min-w-0 max-w-[230px] sm:max-w-xs lg:max-w-[230px] items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-left text-xs text-[#5C4738] shadow-inner transition-colors hover:bg-white"
        >
          <Search
            className="h-3.5 w-3.5 shrink-0 text-[#8A5300]"
            aria-hidden="true"
          />
          <span className="truncate font-sans font-medium">
            <span className="sm:hidden">{t.nav.searchShortPlaceholder}</span>
            <span className="hidden sm:inline">{t.nav.searchPlaceholder}</span>
          </span>
        </button>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#FDF6EC]/85"
        >
          {navItems.map((item) => {
            const active = isActive(item.key);
            return (
              <a
                key={item.key}
                href={buildRouteHash(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-white font-semibold'
                    : 'hover:text-[#F4B400]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="header-nav-underline"
                    transition={{ type: 'spring', stiffness: 480, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#F4B400]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (EN | FIL) + Desktop CTA / Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.nav.langToggleAria}
            className="inline-flex h-8 items-center rounded-xl bg-[#432815] p-0.5 border border-white/15 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#F4B400] text-[#231710]'
                  : 'text-[#FDF6EC]/80 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('fil')}
              aria-pressed={lang === 'fil'}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-colors whitespace-nowrap ${
                lang === 'fil'
                  ? 'bg-[#F4B400] text-[#231710]'
                  : 'text-[#FDF6EC]/80 hover:text-white'
              }`}
            >
              FIL
            </button>
          </div>

          <motion.button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartExplore();
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={IOS_TAP}
            className="hidden lg:inline-flex min-h-[36px] items-center justify-center rounded-xl bg-[#F4B400] px-3.5 py-1.5 text-xs font-bold text-[#231710] whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(244,180,0,0.3)] transition-colors hover:bg-[#E0A300]"
          >
            {t.nav.explore}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={IOS_TAP}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl border border-white/20 bg-[#432815] text-white lg:hidden hover:bg-[#351F10] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="border-t border-white/10 bg-[#4A2E1A] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item.key);
                return (
                  <a
                    key={item.key}
                    href={buildRouteHash(item.route)}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-center rounded-2xl px-4 text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#F4B400] text-[#231710] font-semibold'
                        : 'text-[#FDF6EC] hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onStartExplore();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-2xl bg-[#F4B400] px-4 py-2.5 text-sm font-bold text-[#231710] transition-colors hover:bg-[#E0A300]"
                >
                  {t.nav.explore}
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
