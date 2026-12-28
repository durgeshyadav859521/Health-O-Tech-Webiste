import { motion } from 'framer-motion';
import { Trophy, Award, FileText, Lightbulb, CheckCircle2 } from 'lucide-react';

export default function MilestonesSection() {
  const milestones = [
    {
      year: '2026',
      badge: 'Campus Flagship',
      title: "Run Riot '26 Marathon Triumph",
      desc: 'Hosted 500+ runners across certified 5K/10K campus tracks, integrating digital health monitoring and wearable sensor demonstrations.',
      icon: Trophy,
      iconBg: 'bg-[var(--accent-mint)]',
    },
    {
      year: '2025',
      badge: 'Hackathon Win',
      title: '1st Place — National MedTech Hack',
      desc: 'Secured first place among 60+ collegiate teams for building an edge-AI real-time arrhythmia detection system using embedded microcontrollers.',
      icon: Award,
      iconBg: 'bg-[var(--accent-sky)]',
    },
    {
      year: '2025',
      badge: 'Academic Research',
      title: 'IEEE Conference Paper Publication',
      desc: 'Core research vertical authored and presented a research paper on predictive ECG telemetry and federated learning in healthcare informatics.',
      icon: FileText,
      iconBg: 'bg-[var(--accent-lavender)]',
    },
    {
      year: '2024',
      badge: 'Innovation',
      title: 'Patent Filing & Bio-Prototyping',
      desc: 'Student teams submitted provisional patent applications for an affordable myoelectric prosthetic hand and automated IV fluid level alerts.',
      icon: Lightbulb,
      iconBg: 'bg-[var(--accent-amber)]',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
            Milestones
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          Celebrating our student engineers, researchers, and event organizers who consistently push the boundaries of medical technology.
        </motion.p>
      </div>

      {/* Milestones Cards Grid with Unified Stagger */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {milestones.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="relative p-6 nb-card nb-interactive flex flex-col justify-between group overflow-hidden"
            >
              {/* Corner Year Stamp */}
              <div className="flex items-center justify-between mb-5">
                <div className={`w-11 h-11 nb-icon-circle flex items-center justify-center ${item.iconBg} text-[#141414]`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-display font-extrabold text-lg text-[#141414] tabular-nums">
                    {item.year}
                  </span>
                  <span className="font-sans-body text-[10px] text-[#141414] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-[var(--bg)] border border-[#141414]">
                    {item.badge}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="font-display font-extrabold text-base sm:text-lg text-[#141414] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="font-sans-body text-xs text-[var(--text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Verified Badge */}
              <div className="mt-5 pt-3 border-t-2 border-[#141414]/15 flex items-center gap-1.5 text-[11px] font-bold text-[#141414] font-sans-body">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#141414]" />
                <span>Verified Club Milestone</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
