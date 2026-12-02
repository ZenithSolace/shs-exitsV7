import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Bookmark } from 'lucide-react';
import { AboutProjectPage } from './components/AboutProjectPage';
import { AdmissionGuideModal } from './components/AdmissionGuideModal';
import { BottomNavBar } from './components/BottomNavBar';
import { CommutePlannerModal } from './components/CommutePlannerModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { PrintableFamilySummary } from './components/PrintableFamilySummary';
import { ProgramDetailPage } from './components/ProgramDetailPage';
import { ProgramDirectoryPage } from './components/ProgramDirectoryPage';
import { QuickFinderModal } from './components/QuickFinderModal';
import { ShortlistModal } from './components/ShortlistModal';
import { StrandSelectionPage } from './components/StrandSelectionPage';
import { TesdaDirectoryPage } from './components/TesdaDirectoryPage';
import { TutorialModal } from './components/TutorialModal';
import { UniversityDirectoryPage } from './components/UniversityDirectoryPage';
import { LanguageProvider } from './i18n/LanguageContext';
import type { AppRoute, CollegeProgram, StrandId } from './types/directory';
import {
  buildRouteHash,
  getProgramById,
  parseRouteHash,
} from './utils/directory';
import { toggleSavedProgramId } from './utils/features';

const SAVED_STORAGE_KEY = 'shs_exit_mmdbcsi_saved_programs';
const PREFS_STORAGE_KEY = 'shs_exit_mmdbcsi_student_prefs';

interface StudentPrefs {
  studentTrack: StrandId;
  originPresetId: string;
  customOrigin: string;
  selectedSchoolByProgram: Record<string, string>;
}

const DEFAULT_PREFS: StudentPrefs = {
  studentTrack: 'stem',
  originPresetId: 'dinalupihan',
  customOrigin: '',
  selectedSchoolByProgram: {},
};

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') {
    return { view: 'home' };
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1' && !window.location.hash) {
    return { view: 'strands' };
  }
  return parseRouteHash(window.location.hash);
}

function getInitialSavedIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function getInitialPrefs(): StudentPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<StudentPrefs>;
    return {
      studentTrack: parsed.studentTrack ?? DEFAULT_PREFS.studentTrack,
      originPresetId: parsed.originPresetId ?? DEFAULT_PREFS.originPresetId,
      customOrigin: parsed.customOrigin ?? DEFAULT_PREFS.customOrigin,
      selectedSchoolByProgram:
        parsed.selectedSchoolByProgram ??
        DEFAULT_PREFS.selectedSchoolByProgram,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

const FADE_PAGE_VARIANTS = {
  enter: {
    opacity: 0,
  },
  center: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
  },
};

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const prevRouteRef = useRef<AppRoute>(route);

  // Mobile bottom quick-nav slider only reveals after user clicks startup CTA ("Explore Pathways") or navigates past Home
  const [hasEnteredDirectory, setHasEnteredDirectory] = useState<boolean>(
    () => route.view !== 'home',
  );

  const [savedProgramIds, setSavedProgramIds] =
    useState<string[]>(getInitialSavedIds);
  const [prefs, setPrefs] = useState<StudentPrefs>(getInitialPrefs);

  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [tutorialOpen, setTutorialOpen] = useState(false);

  const [commuteOpen, setCommuteOpen] = useState(false);
  const [commuteInstitutionId, setCommuteInstitutionId] = useState<string>('bpsu');

  const [admissionGuideOpen, setAdmissionGuideOpen] = useState(false);
  const [admissionContext, setAdmissionContext] = useState<{
    trackId?: StrandId;
    programName?: string;
    schoolName?: string;
  }>({});

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SAVED_STORAGE_KEY,
        JSON.stringify(savedProgramIds),
      );
    } catch {
      // Ignore storage quota errors safely
    }
  }, [savedProgramIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors safely
    }
  }, [prefs]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteHash(window.location.hash);
      prevRouteRef.current = next;
      setRoute(next);
      if (next.view !== 'home') {
        setHasEnteredDirectory(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const navigateTo = (nextRoute: AppRoute) => {
    const prevRoute = prevRouteRef.current;
    const isSamePageSwitch =
      (prevRoute.view === 'universities' && nextRoute.view === 'universities') ||
      (prevRoute.view === 'strand-programs' &&
        nextRoute.view === 'strand-programs') ||
      (prevRoute.view === 'tesda' && nextRoute.view === 'tesda');

    if (nextRoute.view !== 'home') {
      setHasEnteredDirectory(true);
    }

    const nextHash = buildRouteHash(nextRoute);
    prevRouteRef.current = nextRoute;

    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
    }

    if (!isSamePageSwitch) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleStartExplore = () => {
    setHasEnteredDirectory(true);
    navigateTo({ view: 'strands' });
  };

  const scrollViewKey =
    route.view === 'program-detail'
      ? `program-detail:${route.programId}`
      : route.view;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [scrollViewKey]);

  const handleToggleSaved = (programId: string) => {
    setSavedProgramIds((prev) => toggleSavedProgramId(prev, programId));
  };

  const handleOpenCommute = (institutionId = 'bpsu') => {
    setCommuteInstitutionId(institutionId);
    setCommuteOpen(true);
  };

  const handleOpenAdmissionGuide = (opts?: {
    trackId?: StrandId;
    programName?: string;
    schoolName?: string;
  }) => {
    setAdmissionContext(opts ?? {});
    setAdmissionGuideOpen(true);
  };

  const handleChangeOrigin = (presetId: string, customOrigin: string) => {
    setPrefs((prev) => ({
      ...prev,
      originPresetId: presetId,
      customOrigin,
    }));
  };

  const handleChangeTrack = (studentTrack: StrandId) => {
    setPrefs((prev) => ({ ...prev, studentTrack }));
  };

  const handleSelectSchoolForProgram = (
    programId: string,
    institutionId: string,
  ) => {
    setPrefs((prev) => ({
      ...prev,
      selectedSchoolByProgram: {
        ...prev.selectedSchoolByProgram,
        [programId]: institutionId,
      },
    }));
  };

  const savedPrograms = savedProgramIds
    .map((id) => getProgramById(id))
    .filter((p): p is CollegeProgram => Boolean(p));

  const routeKey =
    route.view === 'universities'
      ? 'universities'
      : route.view === 'strand-programs'
        ? 'strand-programs'
        : route.view === 'tesda'
          ? 'tesda'
          : buildRouteHash(route);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <PrintableFamilySummary
          programs={savedPrograms}
          studentTrack={prefs.studentTrack}
          selectedPresetId={prefs.originPresetId}
          customOrigin={prefs.customOrigin}
          selectedSchoolByProgram={prefs.selectedSchoolByProgram}
        />

        <div className="flex min-h-screen flex-col text-[#231710] print:hidden">
          <Header
            currentRoute={route}
            onNavigate={navigateTo}
            onOpenQuickSearch={() => setQuickSearchOpen(true)}
            onStartExplore={handleStartExplore}
          />

          <main className="flex-1 overflow-x-clip">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={routeKey}
                variants={FADE_PAGE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.14, ease: 'easeOut' }}
              >
                {route.view === 'home' && (
                  <HomePage
                    onStartExplore={handleStartExplore}
                    onOpenTutorial={() => setTutorialOpen(true)}
                    onOpenCommute={() => handleOpenCommute('bpsu')}
                    onOpenShortlist={() => setShortlistOpen(true)}
                    savedCount={savedProgramIds.length}
                  />
                )}
                {route.view === 'strands' && (
                  <StrandSelectionPage
                    onNavigate={navigateTo}
                    onOpenQuickSearch={() => setQuickSearchOpen(true)}
                    onOpenTutorial={() => setTutorialOpen(true)}
                  />
                )}
                {route.view === 'strand-programs' && (
                  <ProgramDirectoryPage
                    strandId={route.strandId}
                    savedProgramIds={savedProgramIds}
                    onToggleSaved={handleToggleSaved}
                    onNavigate={navigateTo}
                  />
                )}
                {route.view === 'program-detail' && (
                  <ProgramDetailPage
                    programId={route.programId}
                    isSaved={savedProgramIds.includes(route.programId)}
                    onToggleSaved={() => handleToggleSaved(route.programId)}
                    onNavigate={navigateTo}
                    onOpenCommute={handleOpenCommute}
                    onOpenAdmissionGuide={handleOpenAdmissionGuide}
                  />
                )}
                {route.view === 'universities' && (
                  <UniversityDirectoryPage
                    initialProgramId={route.programId}
                    initialStrandId={route.strandId}
                    initialInstitutionId={route.institutionId}
                    initialTab={route.tab}
                    onNavigate={navigateTo}
                    onOpenCommute={handleOpenCommute}
                    onOpenAdmissionGuide={handleOpenAdmissionGuide}
                  />
                )}
                {route.view === 'tesda' && (
                  <TesdaDirectoryPage
                    initialTrackId={route.strandId}
                    onNavigate={navigateTo}
                    onOpenCommute={handleOpenCommute}
                  />
                )}
                {route.view === 'about' && (
                  <AboutProjectPage
                    onNavigate={navigateTo}
                    onOpenTutorial={() => setTutorialOpen(true)}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer
            onNavigate={navigateTo}
            bottomBarVisible={hasEnteredDirectory}
          />

          <BottomNavBar
            visible={hasEnteredDirectory}
            currentRoute={route}
            onNavigate={navigateTo}
            onOpenCommute={() => handleOpenCommute('bpsu')}
          />

          {/* Compact Floating Saved Shortlist Dock */}
          <AnimatePresence>
            {savedProgramIds.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className={`fixed right-4 z-40 ${
                  hasEnteredDirectory ? 'bottom-[70px] md:bottom-4' : 'bottom-4'
                }`}
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.93 }}
                  onClick={() => setShortlistOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-2xl ios-glass px-4 py-2 text-xs font-semibold text-[#231710] shadow-[0_12px_30px_-8px_rgba(92,58,33,0.28)] hover:border-[#D99B00]"
                >
                  <Bookmark
                    className="h-3.5 w-3.5 text-[#8A5300]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    Saved &amp; Compare ({savedProgramIds.length})
                  </span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          <QuickFinderModal
            isOpen={quickSearchOpen}
            onClose={() => setQuickSearchOpen(false)}
            onNavigate={navigateTo}
          />

          <ShortlistModal
            isOpen={shortlistOpen}
            savedIds={savedProgramIds}
            studentTrack={prefs.studentTrack}
            selectedPresetId={prefs.originPresetId}
            customOrigin={prefs.customOrigin}
            selectedSchoolByProgram={prefs.selectedSchoolByProgram}
            onChangeTrack={handleChangeTrack}
            onChangeOrigin={handleChangeOrigin}
            onSelectSchoolForProgram={handleSelectSchoolForProgram}
            onOpenCommute={handleOpenCommute}
            onClose={() => setShortlistOpen(false)}
            onRemove={handleToggleSaved}
            onClearAll={() => setSavedProgramIds([])}
            onNavigate={navigateTo}
          />

          <CommutePlannerModal
            isOpen={commuteOpen}
            initialInstitutionId={commuteInstitutionId}
            selectedPresetId={prefs.originPresetId}
            customOrigin={prefs.customOrigin}
            onChangeOrigin={handleChangeOrigin}
            onClose={() => setCommuteOpen(false)}
          />

          <AdmissionGuideModal
            isOpen={admissionGuideOpen}
            defaultTrack={admissionContext.trackId ?? prefs.studentTrack}
            defaultProgramName={admissionContext.programName}
            defaultSchoolName={admissionContext.schoolName}
            onClose={() => setAdmissionGuideOpen(false)}
          />

          <TutorialModal
            isOpen={tutorialOpen}
            onClose={() => setTutorialOpen(false)}
            onNavigate={navigateTo}
          />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
