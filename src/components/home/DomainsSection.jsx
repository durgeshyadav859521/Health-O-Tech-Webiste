import { motion } from 'framer-motion';
import {
  BrainCircuit,
  HeartPulse,
  HandHeart,
  Database,
  Cpu,
  Mic,
} from 'lucide-react';

export default function DomainsSection() {
  const domains = [
    {
      icon: BrainCircuit,
      title: 'Generative AI & Health Analytics',
      tagline: 'Clinical ML & Data Visualization',
      desc: 'Building generative AI solutions, predictive healthcare models, and Python data-visualization pipelines—championed through hackathons like Hack4Health and GenesisX.',
      tags: ['GenAI', 'Healthcare Analytics', 'Python', 'Model Optimization'],
      iconBg: 'bg-[var(--accent-sky)]',
      tagBg: 'bg-[var(--accent-sky)]/25',
    },
    {
      icon: HeartPulse,
      title: 'Public Health & Wellness Drives',
      tagline: 'Preventive Care & Fitness Initiatives',
      desc: "Organizing campus-wide marathons, medical check-up camps, and hospital collaborations—from Run Riot and World Health Day runs to National Doctor's Day camps.",
      tags: ['Run Riot', 'Health Camps', 'CardioQuest', 'Preventive Care'],
      iconBg: 'bg-[var(--accent-mint)]',
      tagBg: 'bg-[var(--accent-mint)]/30',
    },
    {
      icon: HandHeart,
      title: 'Mental Health & Disease Awareness',
      tagline: 'Empathy-Driven Community Outreach',
      desc: 'Bridging medical facts with human stories through expert seminars and interactive campaigns like REVIVE (World Mental Health Day) and The Wall of Hope (World Cancer Day).',
      tags: ['REVIVE', 'Cancer Awareness', 'JNCHRC', 'Counseling'],
      iconBg: 'bg-[var(--accent-lavender)]',
      tagBg: 'bg-[var(--accent-lavender)]/35',
    },
    {
      icon: Database,
      title: 'Health Informatics & Bio-Systems',
      tagline: 'Clinical Knowledge & Bio-Telemetry',
      desc: 'Exploring electronic health systems, physiological data interpretation, and biomedical problem-solving across academic tracks and competitions like Cardiathon.',
      tags: ['Health Informatics', 'BHI Track', 'Clinical Data', 'Bio-Signals'],
      iconBg: 'bg-[var(--accent-amber)]',
      tagBg: 'bg-[var(--accent-amber)]/35',
    },
    {
      icon: Cpu,
      title: 'MedTech Hackathons & Ideathons',
      tagline: 'Rapid Prototyping & Problem Solving',
      desc: "Hosting competitive 24-hour coding sprints, healthcare ideathons, and multi-round analytical challenges including AdVITya's GenesisX, Tech Siege, and CardioQuest.",
      tags: ['Hack4Health', 'GenesisX', 'Tech Siege', 'Ideathons'],
      iconBg: 'bg-[var(--accent-rose)]',
      tagBg: 'bg-[var(--accent-rose)]/35',
    },
    {
      icon: Mic,
      title: 'Industry & Startup Conclaves',
      tagline: 'Leadership, Mentorship & Ecosystem',
      desc: "Connecting students with health-tech founders, clinicians, and tech educators—featuring flagship sessions like PULSE 1.0 and Shark Tank India's DigiQure.",
      tags: ['PULSE 1.0', 'DigiQure', 'Hospital Panels', 'Career Guidance'],
      iconBg: 'bg-[var(--accent-sky)]',
      tagBg: 'bg-[var(--accent-sky)]/25',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section id="domains" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
        >
          Core{' '}
          <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-lavender)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
            Domains
          </span>{' '}
          We Explore
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          Specialized technical and health-impact divisions where our teams build AI solutions, host hackathons, and lead campus wellness initiatives.
        </motion.p>
      </div>

      {/* 3x2 Grid with Staggered Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {domains.map((domain, idx) => {
          const Icon = domain.icon;
          return (
            <motion.div
              key={domain.title}
              variants={cardVariants}
              className="group relative p-6 sm:p-7 nb-card nb-interactive flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Icon Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 nb-icon-circle flex items-center justify-center ${domain.iconBg} text-[#141414]`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display font-extrabold text-xs tabular-nums px-2.5 py-1 rounded-full bg-[var(--bg)] border-2 border-[#141414] text-[#141414]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#141414] mb-1">
                  {domain.title}
                </h3>
                <p className="font-sans-body text-xs font-bold uppercase tracking-wider mb-3 text-[var(--text-muted)]">
                  {domain.tagline}
                </p>

                {/* Description */}
                <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-6">
                  {domain.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t-2 border-[#141414]/15">
                {domain.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-sans-body font-bold text-[10px] px-2.5 py-1 rounded-full border border-[#141414] text-[#141414] ${domain.tagBg}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
