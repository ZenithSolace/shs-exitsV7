import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  HelpCircle,
  X,
} from 'lucide-react';
import type { AppRoute } from '../types/directory';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

const FADE_SLIDE_VARIANTS = {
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

interface TutorialSlide {
  stepLabel: string;
  title: string;
  summary: string;
  tipLabel: string;
  tipText: string;
  highlights: string[];
  icon: 'compass' | 'book' | 'building' | 'bookmark';
}

const TUTORIAL_SLIDES: readonly TutorialSlide[] = [
  {
    stepLabel: 'Step 01 · Choose Your Track',
    title: 'Start with your Grade 12 SHS Track',
    summary:
      'Pick ABM, HUMSS, STEM, HE, ICT, or SPORTS to see college degrees that match what you are already taking at MMDBCSI.',
    tipLabel: 'Not sure which track fits your goal?',
    tipText:
      'Tap Quick Track Matcher on the Tracks page to answer 3 short questions and get matched in seconds.',
    highlights: [
      'ABM — Business & Finance',
      'HUMSS — Social Sciences & Education',
      'STEM — Science, Tech & Health',
      'HE / ICT / SPORTS — Specialized Tracks',
    ],
    icon: 'compass',
  },
  {
    stepLabel: 'Step 02 · Read & Save Courses',
    title: 'Explore courses made easy to read',
    summary:
      'Filter courses by focus area or keyword. Open any degree to see what you will study, at-a-glance Bataan & Pampanga school counts, and related courses.',
    tipLabel: 'Shortlist as you browse',
    tipText:
      'Tap the Bookmark icon on any course card to save up to 8 choices for side-by-side comparison.',
    highlights: [
      'Plain-English course summaries',
      'Public vs. Private school breakdown',
      'Before You Apply Grade 12 checklist',
      'Related courses in the same field',
    ],
    icon: 'book',
  },
  {
    stepLabel: 'Step 03 · Colleges, TESDA & Commute',
    title: 'Check Bataan & Pampanga schools + TESDA',
    summary:
      'Compare Free Tuition (RA 10931) colleges and short TESDA NC II/III courses, then type your current location to get predicted fares and a Google Maps commute link.',
    tipLabel: 'Looking for short free skills training?',
    tipText:
      'Open the TESDA tab anytime for free-tuition Bataan & Pampanga training centers, scholarships (UAQTEA/TWSP/STEP), and requirements.',
    highlights: [
      'Filter by Province (Bataan / Pampanga)',
      'Free Tuition (RA 10931) & TESDA tabs',
      'Commute Route & Fare Planner',
      'Direct official school website links',
    ],
    icon: 'building',
  },
  {
    stepLabel: 'Step 04 · Compare & Prepare',
    title: 'Compare side by side & print for family',
    summary:
      'Save courses to your shortlist to compare track fit, scholarships, and commute costs together, build your admissions letter, or print a one-page plan.',
    tipLabel: 'Important Grade 12 reminder',
    tipText:
      'Always confirm application deadlines, entrance exams, and scholarship openings directly on each school or TESDA center’s official site.',
    highlights: [
      'Saved courses stay in your browser',
      'Admissions Letter builder & checklist',
      'Quick Search (Ctrl/Cmd + K) anytime',
      'One-tap Family Print / PDF summary',
    ],
    icon: 'bookmark',
  },
];

function SlideIcon({ type }: { type: TutorialSlide['icon'] }) {
  const cls = 'h-6 w-6 text-[#5C3A21]';
  switch (type) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'bookmark':
      return <Bookmark className={cls} aria-hidden="true" />;
  }
}

export function TutorialModal({
  isOpen,
  onClose,
  onNavigate,
}: TutorialModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setSlideIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => Math.min(TUTORIAL_SLIDES.length - 1, prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        setSlideIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const current = TUTORIAL_SLIDES[slideIndex];
  const isFirst = slideIndex === 0;
  const isLast = slideIndex === TUTORIAL_SLIDES.length - 1;

  const goTo = (nextIdx: number) => {
    setSlideIndex(nextIdx);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="How to use SHS Exit tutorial"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231710]/35 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-[28px] bg-[#FFFDF9]/96 backdrop-blur-xl border border-[#5C3A21]/15 p-6 shadow-[0_24px_60px_-16px_rgba(35,23,16,0.28)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#5C3A21]/[0.08] pb-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#231710]">
                <HelpCircle className="h-4 w-4 text-[#8A5300]" aria-hidden="true" />
                <span>How to Use SHS Exit (Grade 12 Guide)</span>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                aria-label="Close tutorial"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#5C3A21]/[0.06] text-[#231710] hover:bg-[#5C3A21]/[0.12]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Slide Content */}
            <div className="mt-5 min-h-[300px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slideIndex}
                  variants={FADE_SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  <div className="flex items-center justify-center gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4B400]/22 border border-[#D99B00]/30">
                      <SlideIcon type={current.icon} />
                    </div>
                  </div>

                  <p className="mt-3 text-center font-sans text-xs font-semibold text-[#8A5300]">
                    {current.stepLabel}
                  </p>
                  <h3 className="mt-1.5 text-center font-display text-xl font-bold tracking-[-0.02em] text-[#231710] sm:text-2xl">
                    {current.title}
                  </h3>
                  <p className="mx-auto mt-2.5 max-w-md text-center text-sm leading-relaxed text-[#433227]">
                    {current.summary}
                  </p>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {current.highlights.map((point) => (
                      <div
                        key={point}
                        className="rounded-xl border border-[#5C3A21]/10 bg-white px-3.5 py-2.5 text-xs font-medium text-[#231710]"
                      >
                        {point}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-2xl border border-[#D99B00]/30 bg-[#FEF7E0] p-3.5 text-left">
                    <p className="font-sans text-xs font-semibold text-[#8A5300]">
                      Tip · {current.tipLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#433227]">
                      {current.tipText}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Controls */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#5C3A21]/[0.08] pt-4">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                disabled={isFirst}
                onClick={() => goTo(slideIndex - 1)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl border border-[#5C3A21]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#231710] hover:bg-[#FAF7F2] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </motion.button>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Tutorial steps">
                {TUTORIAL_SLIDES.map((_, idx) => {
                  const active = idx === slideIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Tutorial step ${idx + 1}`}
                      onClick={() => goTo(idx)}
                      className="p-1"
                    >
                      <motion.span
                        animate={{
                          width: active ? 22 : 8,
                          backgroundColor: active ? '#5C3A21' : 'rgba(92,58,33,0.22)',
                        }}
                        transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                        className="block h-2 rounded-full"
                      />
                    </button>
                  );
                })}
              </div>

              {isLast ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    onClose();
                    onNavigate({ view: 'strands' });
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl bg-[#5C3A21] px-4 py-2 text-xs font-semibold text-white hover:bg-[#432815]"
                >
                  <span>Start Exploring Tracks</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => goTo(slideIndex + 1)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl bg-[#F4B400] px-4 py-2 text-xs font-semibold text-[#231710] hover:bg-[#E0A300]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
