import { motion } from 'motion/react';
import { Bus, GraduationCap, Landmark, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getAllStrands } from '../utils/directory';

/**
 * Hand-built SHS Exit roadmap infographic:
 * 6 MMDBCSI tracks → SHS Graduate → College · TESDA · Commute.
 * Pure HTML + SVG so it is always crisp, translatable, and never fails to load.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

// Vertical centers (in a 0–120 viewBox) of evenly split rows.
const rowCenters = (count: number) =>
  Array.from({ length: count }, (_, i) => ((i + 0.5) / count) * 120);

function Connector({
  from,
  to,
  className,
  accentIndex,
}: {
  from: number[];
  to: number[];
  className?: string;
  accentIndex?: number;
}) {
  const pairs =
    from.length >= to.length
      ? from.map((y) => [y, to[0]] as const)
      : to.map((y) => [from[0], y] as const);

  return (
    <svg
      viewBox="0 0 100 120"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {pairs.map(([y1, y2], i) => {
        const d = `M0 ${y1} C55 ${y1} 45 ${y2} 100 ${y2}`;
        const accent = accentIndex === undefined || accentIndex === i;
        return (
          <g key={i}>
            <path
              d={d}
              stroke="#5C3A21"
              strokeOpacity="0.12"
              strokeWidth="5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={d}
              stroke={accent ? '#D99B00' : '#8A5300'}
              strokeOpacity={accent ? 1 : 0.55}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="5 5"
              vectorEffect="non-scaling-stroke"
              className="roadmap-flow"
            />
          </g>
        );
      })}
    </svg>
  );
}

interface Destination {
  key: string;
  Icon: LucideIcon;
  title: string;
  sub: string;
  tile: string;
  iconColor: string;
}

export function HeroInfographic() {
  const { t } = useLanguage();
  const copy = t.home.infographic;
  const strands = getAllStrands();

  const destinations: Destination[] = [
    {
      key: 'college',
      Icon: Landmark,
      title: copy.collegeTitle,
      sub: copy.collegeSub,
      tile: 'bg-[#5C3A21]',
      iconColor: 'text-[#F4B400]',
    },
    {
      key: 'tesda',
      Icon: Wrench,
      title: copy.tesdaTitle,
      sub: copy.tesdaSub,
      tile: 'bg-[#F4B400]',
      iconColor: 'text-[#231710]',
    },
    {
      key: 'commute',
      Icon: Bus,
      title: copy.commuteTitle,
      sub: copy.commuteSub,
      tile: 'bg-[#8A5300]',
      iconColor: 'text-[#FFFDF9]',
    },
  ];

  return (
    <figure
      className="relative m-0 h-44 w-full overflow-hidden bg-[#FEF7E0] sm:h-48 lg:h-52"
      style={{
        backgroundImage:
          'radial-gradient(rgba(92,58,33,0.09) 1px, transparent 1.2px), radial-gradient(420px 220px at 30% 50%, rgba(244,180,0,0.22), transparent 70%)',
        backgroundSize: '14px 14px, 100% 100%',
      }}
    >
      <figcaption className="sr-only">{copy.ariaLabel}</figcaption>

      {/* Soft corner label */}
      <span className="absolute left-3 top-2.5 hidden rounded-full bg-[#FFFDF9]/80 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#8A5300] ring-1 ring-[#5C3A21]/10 lg:inline-block">
        {copy.badge}
      </span>

      <div className="relative flex h-full items-stretch px-3 py-3 sm:px-5 sm:py-4 lg:px-7 lg:pt-8 lg:pb-4">
        {/* Column 1 · Six SHS tracks (tablet & desktop) */}
        <ul
          className="hidden w-[84px] shrink-0 grid-rows-6 sm:grid lg:w-[96px]"
          aria-label={copy.tracksLabel}
        >
          {strands.map((strand, i) => (
            <motion.li
              key={strand.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * i, ease: EASE }}
              className="flex items-center py-[2px]"
            >
              <span
                className={`flex h-full w-full items-center justify-center rounded-lg text-[10px] font-bold tracking-wide lg:text-[11px] ${
                  i % 2 === 0
                    ? 'bg-[#FFFDF9] text-[#5C3A21] ring-1 ring-[#5C3A21]/15'
                    : 'bg-[#5C3A21] text-[#FDF6EC]'
                }`}
              >
                {strand.code}
              </span>
            </motion.li>
          ))}
        </ul>

        <Connector
          from={rowCenters(6)}
          to={[60]}
          className="hidden h-full w-8 shrink-0 sm:block lg:w-14"
        />

        {/* Column 2 · SHS Graduate hub */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 26, delay: 0.2 }}
          className="relative ml-4 flex w-[64px] shrink-0 items-center justify-center text-center sm:ml-0 sm:w-[72px] lg:w-[84px]"
        >
          <div className="relative">
            <span className="absolute -inset-2 rounded-full bg-[#F4B400]/25 sm:-inset-2.5" aria-hidden="true" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#5C3A21] shadow-[0_10px_22px_-8px_rgba(92,58,33,0.6)] ring-4 ring-[#FFFDF9] sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]">
              <GraduationCap className="h-7 w-7 text-[#F4B400] sm:h-8 sm:w-8" aria-hidden="true" />
            </span>
          </div>
          <div className="absolute left-1/2 top-[calc(50%+38px)] -translate-x-1/2 whitespace-nowrap sm:top-[calc(50%+42px)] lg:top-[calc(50%+46px)]">
            <p className="font-display text-[12px] font-bold leading-tight text-[#231710] sm:text-[13px]">
              {copy.hubTitle}
            </p>
            <p className="mt-0.5 text-[10px] font-medium leading-tight text-[#756153] sm:text-[11px]">
              {copy.hubSub}
            </p>
          </div>
        </motion.div>

        <Connector
          from={[60]}
          to={rowCenters(3)}
          accentIndex={0}
          className="h-full min-w-[22px] flex-1"
        />

        {/* Column 3 · Three pathways */}
        <ul className="grid w-[56%] max-w-[300px] shrink-0 grid-rows-3 sm:w-[46%] lg:w-[300px]">
          {destinations.map(({ key, Icon, title, sub, tile, iconColor }, i) => (
            <motion.li
              key={key}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.3 + 0.08 * i, ease: EASE }}
              className="flex items-center py-[3px] sm:py-1"
            >
              <div className="relative flex h-full w-full items-center gap-2.5 rounded-2xl border border-[#5C3A21]/12 bg-[#FFFDF9] px-2 shadow-[0_6px_16px_-10px_rgba(35,23,16,0.25)] sm:gap-3 sm:px-2.5">
                <span
                  className="absolute -left-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#D99B00] ring-2 ring-[#FFFDF9]"
                  aria-hidden="true"
                />
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] sm:h-8 sm:w-8 lg:h-9 lg:w-9 lg:rounded-xl ${tile}`}
                >
                  <Icon className={`h-4 w-4 lg:h-[18px] lg:w-[18px] ${iconColor}`} aria-hidden="true" />
                </span>
                <span className="min-w-0 text-left">
                  <span className="block truncate font-display text-[12px] font-bold leading-tight text-[#231710] sm:text-[13px] lg:text-sm">
                    {title}
                  </span>
                  <span className="block truncate text-[10px] font-medium leading-tight text-[#756153] tabular-nums sm:text-[11px]">
                    {sub}
                  </span>
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
