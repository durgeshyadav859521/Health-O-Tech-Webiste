import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Dna, Activity } from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      icon: Dna,
      title: 'Biomedical & Genomics',
      desc: 'Exploring computational biology, sequence alignment algorithms, and biomedical signal processing.',
      iconBg: 'bg-[var(--accent-sky)]',
    },
    {
      icon: Cpu,
      title: 'AI Diagnostics & Informatics',
      desc: 'Developing deep learning neural networks for medical imaging, pathology classification, and EHR systems.',
      iconBg: 'bg-[var(--accent-mint)]',
    },
    {
      icon: Activity,
      title: 'IoT & Telemedicine Devices',
      desc: 'Prototyping embedded smart wearable monitors, patient telemetry, and low-latency health alert nodes.',
      iconBg: 'bg-[var(--accent-lavender)]',
    },
  ];

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
        >
          Pioneering{' '}
          <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
            Health Informatics
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          Health-O-Tech (HOT) is VIT Bhopal's premier technical club dedicated to the confluence of clinical medicine, computer science, and bio-engineering.
        </motion.p>
      </div>

      {/* 2-Column Layout: Pillars on Left, Official Banner on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Left Column: Pillars */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.1 + idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 nb-card nb-interactive group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 nb-icon-circle ${pillar.iconBg} text-[#141414] flex items-center justify-center shrink-0`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-[#141414] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="p-4 nb-card-sm bg-[var(--accent-lavender)]/45 flex items-center gap-3 mt-1"
          >
            <div className="w-8 h-8 nb-icon-circle bg-[var(--accent-mint)] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#141414]" />
            </div>
            <span className="font-sans-body text-xs font-semibold text-[#141414]">
              Active student research group affiliated with healthcare hackathons and medical innovation challenges.
            </span>
          </motion.div>
        </div>

        {/* Right Column: Official Club Banner */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative group"
        >
          <div className="relative nb-card overflow-hidden bg-white">
            {/* Banner Image */}
            <img
              src="/banner.jpg"
              alt="Health-O-Tech Club Banner"
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />

            {/* Crisp Neo-Brutalist Bottom Bar */}
            <div className="p-4 bg-white border-t-2 border-[#141414] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-mint)] border border-[#141414]" />
                <span className="font-display font-extrabold text-xs tracking-wider text-[#141414]">
                  HEALTH-O-TECH IDENTITY
                </span>
              </div>
              <span className="font-sans-body text-[11px] font-bold text-[#141414] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--accent-sky)] border-2 border-[#141414]">
                Est. VIT Bhopal
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
