import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flag,
  HeartPulse,
  Stethoscope,
  Mic,
  Activity,
  Brain,
  Code2,
  Cpu,
  Ribbon,
  Trophy,
  Pin,
} from 'lucide-react';

// Ordered LATEST → OLDEST
const STICKY_NOTES = [
  {
    id: 'run-riot-26',
    year: '2026',
    date: '6–7 Apr 2026',
    tag: 'Latest Flagship',
    title: "Run Riot '26",
    desc: 'Our signature annual 5K/10K campus fitness sprint uniting 500+ runners across certified routes with hydration & wellness checkpoints.',
    icon: Trophy,
    noteBg: 'bg-[#E9FDF4]',
    pinBg: 'bg-[var(--accent-mint)]',
    badgeBg: 'bg-[var(--accent-mint)]',
    tilt: '-rotate-2',
    thumb: '/events/run-riot-26/run1.jpg',
    thumbContain: false,
    tape: 'top-center',
  },
  {
    id: 'wall-of-hope-26',
    year: '2026',
    date: '5 Feb 2026',
    tag: 'Cancer Awareness',
    title: 'The Wall of Hope (w/ JNCHRC)',
    desc: 'World Cancer Day seminar at AB-02 Auditorium 2 in collaboration with Jawaharlal Nehru Cancer Hospital & Research Centre.',
    icon: Ribbon,
    noteBg: 'bg-[#F3EEFF]',
    pinBg: 'bg-[var(--accent-lavender)]',
    badgeBg: 'bg-[var(--accent-lavender)]',
    tilt: 'rotate-3',
    thumb: '/events/world-cancer-day-2026/poster-placeholder.svg',
    thumbContain: true,
  },
  {
    id: 'whd-25',
    year: '2025',
    date: '7 Apr 2025',
    tag: 'Campus Marathon',
    title: 'World Health Day Marathon',
    desc: 'Early-morning campus marathon from the Lab Complex under the theme "Healthy Beginnings, Hopeful Futures."',
    icon: HeartPulse,
    noteBg: 'bg-[#EBF4FF]',
    pinBg: 'bg-[var(--accent-sky)]',
    badgeBg: 'bg-[var(--accent-sky)]',
    tilt: '-rotate-[4deg]',
    thumb: '/events/world-health-day-2025/poster-placeholder.svg',
    thumbContain: true,
  },
  {
    id: 'hack4health-24',
    year: '2024',
    date: '9–10 Dec 2024',
    tag: 'GenAI Hackathon',
    title: 'Hack4Health 2024',
    desc: '24-hour Generative AI healthcare hackathon at AB-206 challenging solo builders and student squads to innovate for social good.',
    icon: Cpu,
    noteBg: 'bg-[#FFF9E6]',
    pinBg: 'bg-[var(--accent-amber)]',
    badgeBg: 'bg-[var(--accent-amber)]',
    tilt: 'rotate-[5deg]',
    thumb: '/events/hack4health-2024/banner.jpg',
    thumbContain: true,
  },
  {
    id: 'advitya-24',
    year: '2024',
    date: '22–23 Feb 2024',
    tag: "AdVITya '24",
    title: 'GenesisX & Tech Siege',
    desc: "Fest double-header: GenesisX healthcare analytics hackathon (10 teams) and Tech Siege's 3-round arena (24 teams, 72 participants).",
    icon: Code2,
    noteBg: 'bg-[#F3EEFF]',
    pinBg: 'bg-[var(--accent-mint)]',
    badgeBg: 'bg-[var(--accent-lavender)]',
    tilt: '-rotate-[3deg]',
    thumb: '/events/genesisx-2024/photo-03.jpg',
    thumbContain: false,
  },
  {
    id: 'revive-23',
    year: '2023',
    date: '12 Oct 2023',
    tag: 'Mental Health',
    title: 'REVIVE — Mental Health Day',
    desc: 'Full-day wellness seminar with Ms. Shikha Jha, reflection walls, stigma-awareness skit, and duet musical finale (130 participants).',
    icon: Brain,
    noteBg: 'bg-[#E9FDF4]',
    pinBg: 'bg-[var(--accent-sky)]',
    badgeBg: 'bg-[var(--accent-mint)]',
    tilt: 'rotate-[2.5deg]',
    thumb: '/events/revive-2023/poster.jpg',
    thumbContain: true,
  },
  {
    id: 'cardioquest-23',
    year: '2023',
    date: '29 Sep 2023',
    tag: 'Quiz & Ideathon',
    title: 'CardioQuest — Heart Day',
    desc: 'Three-round cardiac quiz & ideathon at AB-316 with 167 registrations and 120 active participants.',
    icon: Activity,
    noteBg: 'bg-[#EBF4FF]',
    pinBg: 'bg-[var(--accent-lavender)]',
    badgeBg: 'bg-[var(--accent-sky)]',
    tilt: '-rotate-[5deg]',
    thumb: '/events/cardioquest-2023/poster.jpg',
    thumbContain: true,
  },
  {
    id: 'pulse-1-0',
    year: '2023',
    date: '28–29 Jul 2023',
    tag: 'Flagship Session',
    title: 'PULSE 1.0 ft. Gate Smashers',
    desc: 'Two-day packed auditorium keynote with Mr. Varun Singla, live student Q&A, lamp lighting, and club leadership transition.',
    icon: Mic,
    noteBg: 'bg-[#FFF9E6]',
    pinBg: 'bg-[var(--accent-mint)]',
    badgeBg: 'bg-[var(--accent-amber)]',
    tilt: 'rotate-[4deg]',
    thumb: '/events/pulse-1-0-2023/photo-05-crowd-selfie.jpg',
    thumbContain: false,
  },
  {
    id: 'doctors-day-23',
    year: '2023',
    date: '1 Jul 2023',
    tag: 'Health Camp',
    title: "National Doctor's Day '23",
    desc: 'Campus medical checkup camp & felicitation ceremony with JK Hospital, Apple Hospital, and Shree Ji Eye Hospital teams.',
    icon: Stethoscope,
    noteBg: 'bg-[#E9FDF4]',
    pinBg: 'bg-[var(--accent-amber)]',
    badgeBg: 'bg-[var(--accent-mint)]',
    tilt: '-rotate-[2.5deg]',
    thumb: '/events/national-doctors-day-2023/invitation.jpg',
    thumbContain: true,
  },
  {
    id: 'whd-23',
    year: '2023',
    date: '7 Apr 2023',
    tag: 'Awareness & Run',
    title: 'World Health Day 2023',
    desc: 'Charity marathon for cancer care paired with a DigiQure (Shark Tank India S2) founder keynote & felicitation session.',
    icon: HeartPulse,
    noteBg: 'bg-[#EBF4FF]',
    pinBg: 'bg-[var(--accent-sky)]',
    badgeBg: 'bg-[var(--accent-sky)]',
    tilt: 'rotate-[3.5deg]',
    thumb: '/events/world-health-day-2023/poster-digiqure.jpg',
    thumbContain: true,
  },
  {
    id: 'origin',
    year: 'Origin',
    date: 'Founded',
    tag: 'Origin Story',
    title: 'Health-O-Tech Founded',
    desc: 'Launched at VIT Bhopal University as the Health Informatics Club uniting computing, AI, biology, and healthcare innovation.',
    icon: Flag,
    noteBg: 'bg-[#FFF9E6]',
    pinBg: 'bg-[var(--accent-lavender)]',
    badgeBg: 'bg-[var(--accent-amber)]',
    tilt: '-rotate-[4deg]',
    thumb: '/logo.png',
    thumbContain: true,
  },
];

const YEARS = ['All', '2026', '2025', '2024', '2023', 'Origin'];

export default function MilestonesOption4() {
  const [selectedYear, setSelectedYear] = useState('All');

  const filtered =
    selectedYear === 'All'
      ? STICKY_NOTES
      : STICKY_NOTES.filter((note) => note.year === selectedYear);

  return (
    <section id="milestones" className="relative px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-3"
        >
          Club{' '}
          <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-amber)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414] -rotate-1">
            Memory Board
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          Pinned from latest to earliest — hover any note to straighten and bring it forward.
        </motion.p>
      </div>

      {/* Year Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {YEARS.map((yr) => {
          const isActive = selectedYear === yr;
          return (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`font-display font-extrabold text-xs px-4 py-1.5 rounded-full border-2 border-[#141414] cursor-pointer transition-[background-color,box-shadow,transform] duration-150 ${
                isActive
                  ? 'bg-[#141414] text-white shadow-[3px_3px_0px_#2EE59D] -translate-y-0.5'
                  : 'bg-white text-[#141414] hover:bg-[var(--bg)] shadow-[2px_2px_0px_#141414]'
              }`}
            >
              {yr}
            </button>
          );
        })}
      </div>

      {/* Sticky Notes Grid (no outer border container) */}
      <div className="pt-4">
        {/* Exactly 3 Cards per Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-12 gap-y-14 lg:gap-y-16 items-start">
          <AnimatePresence mode="popLayout">
            {filtered.map((note) => {
              const Icon = note.icon;
              return (
                <motion.div
                  key={note.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="relative group hover:z-20"
                >
                  {/* Sticky Note Card (tilted at rest, smoothly straightens & lifts on hover) */}
                  <article
                    className={`relative pt-8 pb-5 px-5 rounded-2xl border-2 border-[#141414] shadow-[5px_6px_0px_#141414] ${note.noteBg} ${note.tilt} will-change-[rotate,translate,scale] group-hover:rotate-0 group-hover:-translate-y-3 group-hover:scale-[1.04] group-hover:shadow-[10px_14px_0px_#141414] transition-[rotate,translate,scale,box-shadow] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]`}
                  >
                    {/* Top Push Pin */}
                    <div
                      aria-hidden="true"
                      className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none"
                    >
                      <div
                        className={`w-8 h-8 rounded-full border-2 border-[#141414] shadow-[2px_3px_0px_rgba(20,20,20,0.45)] flex items-center justify-center ${note.pinBg}`}
                      >
                        <Pin className="w-3.5 h-3.5 text-[#141414] fill-[#141414]/20" />
                      </div>
                      {/* Subtle pin dot shadow right below pinhead */}
                      <span className="w-2.5 h-1 rounded-full bg-[#141414]/35 -mt-0.5 blur-[1px]" />
                    </div>

                    {/* Top Meta Row */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-display font-extrabold text-[11px] tabular-nums px-2.5 py-0.5 rounded-full bg-white border border-[#141414] text-[#141414]">
                        {note.date}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-sans-body text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#141414] text-[#141414] ${note.badgeBg}`}
                      >
                        <Icon className="w-3 h-3" />
                        {note.tag}
                      </span>
                    </div>

                    {/* Polaroid-style Image Frame */}
                    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border-2 border-[#141414] bg-white mb-3.5">
                      <img
                        src={note.thumb}
                        alt={note.title}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full ${
                          note.thumbContain ? 'object-contain p-1.5' : 'object-cover'
                        }`}
                      />
                    </div>

                    {/* Sticky Note Title & Copy */}
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-[#141414] leading-snug mb-1.5">
                      {note.title}
                    </h3>
                    <p className="font-sans-body text-xs text-[#2E2E2E] leading-relaxed">
                      {note.desc}
                    </p>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
