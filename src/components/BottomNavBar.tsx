import { AnimatePresence, motion } from 'motion/react';
import { Building2, Bus, Compass, Home, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppRoute } from '../types/directory';

interface BottomNavBarProps {
  visible: boolean;
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenCommute: () => void;
}

export function BottomNavBar({
  visible,
  currentRoute,
  onNavigate,
  onOpenCommute,
}: BottomNavBarProps) {
  const { t } = useLanguage();

  const isTracksActive =
    currentRoute.view === 'strands' ||
    currentRoute.view === 'strand-programs' ||
    currentRoute.view === 'program-detail';

  const items: Array<{
    key: string;
    label: string;
    active: boolean;
    icon: typeof Home;
    onClick: () => void;
  }> = [
    {
      key: 'home',
      label: t.nav.home,
      active: currentRoute.view === 'home',
      icon: Home,
      onClick: () => onNavigate({ view: 'home' }),
    },
    {
      key: 'tracks',
      label: t.nav.tracks,
      active: isTracksActive,
      icon: Compass,
      onClick: () => onNavigate({ view: 'strands' }),
    },
    {
      key: 'schools',
      label: t.nav.schools,
      active: currentRoute.view === 'universities',
      icon: Building2,
      onClick: () => onNavigate({ view: 'universities' }),
    },
    {
      key: 'tesda',
      label: t.nav.tesda,
      active: currentRoute.view === 'tesda',
      icon: Wrench,
      onClick: () => onNavigate({ view: 'tesda' }),
    },
    {
      key: 'commute',
      label: t.nav.commute,
      active: false,
      icon: Bus,
      onClick: onOpenCommute,
    },
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Mobile quick navigation"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#5C3A21]/14 bg-[#FFFDF9]/95 backdrop-blur-xl shadow-[0_-8px_24px_-10px_rgba(35,23,16,0.14)] md:hidden print:hidden"
        >
          <div className="mx-auto grid h-[58px] max-w-md grid-cols-5 items-center px-1">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  aria-current={item.active ? 'page' : undefined}
                  className={`flex h-full flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
                    item.active
                      ? 'text-[#5C3A21] font-bold'
                      : 'text-[#6B5748] hover:text-[#231710] font-medium'
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-10 items-center justify-center rounded-xl transition-colors ${
                      item.active ? 'bg-[#F4B400]/28 text-[#5C3A21]' : ''
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="max-w-full truncate text-[10px] leading-tight whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
