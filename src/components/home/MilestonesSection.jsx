import { motion } from 'framer-motion';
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
  ArrowDown,
} from 'lucide-react';

const TIMELINE_MILESTONES = [
  {
    date: 'Origin',
    tag: 'Foundation',
    title: 'Club Founded at VIT Bhopal',
    desc: 'Health-O-Tech (Health Informatics Club) launched to bring together computing, biology, and healthcare enthusiasts under one student-led community.',
    icon: Flag,
    accent: 'bg-[var(--accent-amber)]',
    thumb: '/logo.png',
    thumbContain: true,
  },
  {
    date: 'Apr 2023',
    tag: 'Awareness & Run',
    title: 'World Health Day 2023',
    desc: 'Hosted a charity marathon supporting a cancer hospital alongside a Shark Tank India S2 speaker & felicitation session with the founder of DigiQure.',
    icon: HeartPulse,
    accent: 'bg-[var(--accent-sky)]',
    thumb: '/events/world-health-day-2023/poster-digiqure.jpg',
    thumbContain: true,
  },
  {
    date: 'Jul 2023',
    tag: 'Health Camp',
    title: "National Doctor's Day 2023",
    desc: 'Conducted a campus medical checkup camp and felicitation ceremony inviting doctors from JK Hospital, Apple Hospital, and Shree Ji Eye Hospital.',
    icon: Stethoscope,
    accent: 'bg-[var(--accent-mint)]',
    thumb: '/events/national-doctors-day-2023/invitation.jpg',
    thumbContain: true,
  },
  {
    date: 'Jul 2023',
    tag: 'Flagship Session',
    title: 'PULSE 1.0 ft. Gate Smashers',
    desc: 'Two-day packed auditorium flagship featuring Mr. Varun Singla for a keynote career-guidance talk, Q&A, and club leadership transition.',
    icon: Mic,
    accent: 'bg-[var(--accent-lavender)]',
    thumb: '/events/pulse-1-0-2023/photo-05-crowd-selfie.jpg',
    thumbContain: false,
  },
  {
    date: 'Sep 2023',
    tag: 'Quiz & Ideathon',
    title: 'CardioQuest — World Heart Day',
    desc: 'Three-round cardiac health quiz and ideathon at AB-316 with 167 registrations and 120 active participants.',
    icon: Activity,
    accent: 'bg-[var(--accent-sky)]',
    thumb: '/events/cardioquest-2023/poster.jpg',
    thumbContain: true,
  },
  {
    date: 'Oct 2023',
    tag: 'Mental Health',
    title: 'REVIVE — World Mental Health Day',
    desc: 'Full-day wellness seminar with Ms. Shikha Jha, interactive reflection activities, stigma-awareness skit, and musical finale (130 participants).',
    icon: Brain,
    accent: 'bg-[var(--accent-mint)]',
    thumb: '/events/revive-2023/poster.jpg',
    thumbContain: true,
  },
  {
    date: 'Feb 2024',
    tag: "AdVITya '24",
    title: 'GenesisX & Tech Siege',
    desc: "Flagship AdVITya '24 double-header: GenesisX healthcare analytics hackathon (10 teams) and Tech Siege arena (24 teams, 72 participants).",
    icon: Code2,
    accent: 'bg-[var(--accent-lavender)]',
    thumb: '/events/genesisx-2024/photo-03.jpg',
    thumbContain: false,
  },
  {
    date: 'Dec 2024',
    tag: 'GenAI Hackathon',
    title: 'Hack4Health 2024',
    desc: '24-hour Generative AI healthcare hackathon challenging solo and squad builders at AB-206 to innovate for social good.',
    icon: Cpu,
    accent: 'bg-[var(--accent-sky)]',
    thumb: '/events/hack4health-2024/banner.jpg',
    thumbContain: true,
  },
  {
    date: 'Apr 2025',
    tag: 'Campus Marathon',
    title: 'World Health Day Marathon 2025',
    desc: 'Returned with an early-morning campus marathon under the theme "Healthy Beginnings, Hopeful Futures" starting from the Lab Complex.',
    icon: HeartPulse,
    accent: 'bg-[var(--accent-mint)]',
    thumb: '/events/world-health-day-2025/poster-placeholder.svg',
    thumbContain: true,
  },
  {
    date: 'Feb 2026',
    tag: 'Cancer Awareness',
    title: 'The Wall of Hope (w/ JNCHRC)',
    desc: 'World Cancer Day seminar in collaboration with Jawaharlal Nehru Cancer Hospital and Research Centre uniting awareness and survivor stories.',
    icon: Ribbon,
    accent: 'bg-[var(--accent-lavender)]',
    thumb: '/events/world-cancer-day-2026/poster-placeholder.svg',
    thumbContain: true,
  },
  {
    date: 'Apr 2026',
    tag: 'Latest Flagship',
    title: "Run Riot '26",
    desc: 'Our signature annual 5K/10K campus fitness sprint bringing together 500+ runners for health awareness and wellness checkpoints.',
    icon: Trophy,
    accent: 'bg-[var(--accent-mint)]',
    thumb: '/events/run-riot-26/run1.jpg',
    thumbContain: false,
  },
];

export default function MilestonesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section id="milestones" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
        >
          Club{' '}
          <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-sky)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
            Journey &amp; Milestones
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          Follow how Health-O-Tech grew from its founding vision into a thriving calendar of health camps, hackathons, seminars, and campus marathons.
        </motion.p>
      </div>

      {/* Timeline Flow Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="relative max-w-5xl mx-auto"
      >
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-10 left-6 md:left-1/2 md:-translate-x-1/2 w-1 bg-[#141414] rounded-full"
        />

        <div className="space-y-8 md:space-y-10">
          {TIMELINE_MILESTONES.map((step, idx) => {
            const Icon = step.icon;
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={step.title}
                variants={itemVariants}
                className="relative flex items-start md:items-center"
              >
                {/* Node Circle on the Spine */}
                <div
                  className={`absolute left-6 md:left-1/2 -translate-x-1/2 z-10 w-11 h-11 rounded-full border-2 border-[#141414] shadow-[3px_3px_0px_#141414] flex items-center justify-center ${step.accent}`}
                >
                  <Icon className="w-5 h-5 text-[#141414]" />
                </div>

                {/* Horizontal Connector Tick (Desktop) */}
                <div
                  aria-hidden="true"
                  className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-0.5 w-8 bg-[#141414] ${
                    isLeft ? 'right-1/2 mr-[22px]' : 'left-1/2 ml-[22px]'
                  }`}
                />

                {/* Card Column (Alternates Left/Right on Desktop, Right of Spine on Mobile) */}
                <div
                  className={`w-full pl-16 md:pl-0 md:w-[calc(50%-3rem)] ${
                    isLeft ? 'md:mr-auto' : 'md:ml-auto'
                  }`}
                >
                  <article className="p-4 sm:p-5 nb-card bg-white hover:border-[#141414] transition-[box-shadow,transform] duration-200 flex gap-4 items-start">
                    {/* Small Visual Preview */}
                    {step.thumb && (
                      <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 border-[#141414] bg-[var(--bg)] shrink-0">
                        <img
                          src={step.thumb}
                          alt={step.title}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full ${step.thumbContain ? 'object-contain p-0.5' : 'object-cover'}`}
                        />
                      </div>
                    )}

                    {/* Copy */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-2">
                        <span
                          className={`font-display font-extrabold text-[11px] tabular-nums px-2.5 py-0.5 rounded-full border border-[#141414] text-[#141414] ${step.accent}`}
                        >
                          {step.date}
                        </span>
                        <span className="font-sans-body text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--bg)] border border-[#141414] text-[#141414]">
                          {step.tag}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-sm sm:text-base text-[#141414] leading-snug mb-1">
                        {step.title}
                      </h3>
                      <p className="font-sans-body text-xs text-[var(--text-muted)] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </article>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Continuing Arrow Footer Node */}
        <motion.div
          variants={itemVariants}
          className="relative mt-10 flex md:justify-center pl-1 md:pl-0"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 nb-pill bg-white text-[#141414] font-display font-extrabold text-xs uppercase tracking-wider shadow-[3px_3px_0px_#141414] z-10">
            <ArrowDown className="w-4 h-4" />
            <span>More Milestones Ahead</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
