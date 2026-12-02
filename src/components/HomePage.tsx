import { motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  Bus,
  ChevronDown,
  HelpCircle,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ShowcaseArtwork } from './StrandArtwork';
import { HeroInfographic } from './HeroInfographic';

interface HomePageProps {
  onStartExplore: () => void;
  onOpenTutorial: () => void;
  onOpenCommute: () => void;
  onOpenShortlist: () => void;
  savedCount: number;
}

const IOS_SPRING = {
  type: 'spring' as const,
  stiffness: 460,
  damping: 30,
};

export function HomePage({
  onStartExplore,
  onOpenTutorial,
  onOpenCommute,
  onOpenShortlist,
  savedCount,
}: HomePageProps) {
  const { t } = useLanguage();

  return (
    <div>
      {/* Full-Viewport Mobile-First Opening Screen with Infographic on Top */}
      <section className="mx-auto flex min-h-[calc(100svh-56px)] sm:min-h-[calc(100svh-64px)] max-w-5xl flex-col justify-between px-4 pt-5 pb-6 sm:px-6 sm:pt-8 sm:pb-8 lg:px-8">
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center text-center">
          {/* Top Infographic Banner */}
          <div className="w-full overflow-hidden rounded-[26px] border border-[#5C3A21]/14 bg-[#FAF7F2] shadow-[0_14px_34px_-16px_rgba(92,58,33,0.22)]">
            <HeroInfographic />

            <div className="border-t border-[#5C3A21]/[0.1] bg-[#FFFDF9] px-4 py-2.5 text-xs font-semibold text-[#5C3A21] tabular-nums">
              {t.home.heroProofLine}
            </div>
          </div>

          <p className="mt-5 font-sans text-xs font-semibold tracking-wide text-[#8A5300]">
            {t.home.kicker}
          </p>

          <h1 className="mt-2 max-w-2xl font-display text-[1.95rem] font-bold leading-[1.1] tracking-[-0.032em] text-[#231710] sm:text-5xl">
            {t.home.heroTitle}
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#433227] sm:text-lg">
            {t.home.heroSubtitle}
          </p>

          {/* Origin 3-Button Layout (Explore Pathways · Tutorial · Commute & Fares) */}
          <div className="mt-6 flex w-full max-w-md sm:max-w-none flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3">
            <motion.button
              type="button"
              onClick={onStartExplore}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              transition={IOS_SPRING}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-[#5C3A21] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_24px_rgba(92,58,33,0.28)] transition-colors hover:bg-[#432815]"
            >
              <span>{t.home.btnExplore}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <div className="flex w-full sm:w-auto items-center justify-center gap-2.5">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                transition={IOS_SPRING}
                onClick={onOpenTutorial}
                className="inline-flex min-h-[46px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-2xl bg-[#F4B400] px-4 py-2.5 text-sm font-semibold text-[#231710] whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(217,155,0,0.28)] hover:bg-[#E0A300]"
              >
                <HelpCircle
                  className="h-4 w-4 text-[#231710] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.home.btnTutorial}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                transition={IOS_SPRING}
                onClick={onOpenCommute}
                className="inline-flex min-h-[46px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-2xl ios-card px-4 py-2.5 text-sm font-semibold text-[#231710] whitespace-nowrap shrink-0 hover:border-[#D99B00]"
              >
                <Bus
                  className="h-4 w-4 text-[#8A5300] shrink-0"
                  aria-hidden="true"
                />
                <span>{t.home.btnCommute}</span>
              </motion.button>

              {savedCount > 0 && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.94 }}
                  transition={IOS_SPRING}
                  onClick={onOpenShortlist}
                  aria-label={`Open ${savedCount} saved courses`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl ios-card px-3.5 py-2.5 text-sm font-semibold text-[#231710] whitespace-nowrap shrink-0 hover:border-[#D99B00]"
                >
                  <Bookmark
                    className="h-4 w-4 text-[#8A5300]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{savedCount}</span>
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {/* Gentle Scroll Cue at the Bottom of First Fold */}
        <div className="pt-4 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#756153]">
            <span>{t.home.scrollHint}</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#8A5300]" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* One-Scroll Apple-Style Look-Only Feature Showcase */}
      <section
        aria-labelledby="home-showcase-heading"
        className="border-t border-[#5C3A21]/[0.08] bg-[#FFFDF9]/80 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-sans text-xs font-semibold text-[#8A5300]">
              {t.home.showcaseIntroLabel}
            </p>
            <h2
              id="home-showcase-heading"
              className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-[#231710] sm:text-4xl"
            >
              {t.home.showcaseIntroTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C4738]">
              {t.home.showcaseIntroSub}
            </p>
          </div>

          <div className="mt-12 space-y-8 sm:space-y-10">
            {t.home.showcaseItems.map((item, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={item.eyebrow}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="grid items-center gap-6 rounded-[30px] border border-[#5C3A21]/10 bg-[#FAF7F2]/80 p-6 sm:grid-cols-12 sm:p-9 shadow-[0_10px_28px_-16px_rgba(35,23,16,0.12)]"
                >
                  <div
                    className={`sm:col-span-5 ${
                      reversed ? 'sm:order-2' : 'sm:order-1'
                    }`}
                  >
                    <div className="rounded-[22px] border border-[#5C3A21]/10 bg-[#FFFDF9] p-5 text-center">
                      <ShowcaseArtwork index={idx} />
                      <div className="mt-3 border-t border-[#5C3A21]/[0.08] pt-3">
                        <p className="text-[11px] font-medium text-[#756153]">
                          {item.statLabel}
                        </p>
                        <p className="font-display text-lg font-bold text-[#5C3A21] tabular-nums">
                          {item.statValue}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`sm:col-span-7 text-center sm:text-left ${
                      reversed ? 'sm:order-1' : 'sm:order-2'
                    }`}
                  >
                    <p className="font-sans text-xs font-semibold text-[#8A5300]">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#231710] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#433227] sm:text-base">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Clean Closing Action */}
          <div className="mt-12 rounded-[30px] bg-[#5C3A21] px-6 py-10 text-center text-white shadow-[0_18px_40px_-16px_rgba(92,58,33,0.45)] sm:px-10">
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
              {t.home.closingTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#FDF6EC]/85 sm:text-base">
              {t.home.closingSub}
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              transition={IOS_SPRING}
              onClick={onStartExplore}
              className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#F4B400] px-7 py-3 text-base font-bold text-[#231710] shadow-[0_8px_22px_rgba(244,180,0,0.3)] hover:bg-[#E0A300]"
            >
              <span>{t.home.closingCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
