import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
        >
          About{' '}
          <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
            Health-O-Tech
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
        >
          VIT Bhopal University&apos;s Health Informatics Club — bringing medicine, computing, and community well-being together.
        </motion.p>
      </div>

      {/* 2-Column Layout: Clean Editorial Text on Left, Official Banner on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Simple Headings & Paragraphs (no boxed cards) */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <div>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#141414] mb-2">
              Who We Are
            </h3>
            <p className="font-sans-body text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
              Health-O-Tech (HOT) is the official student-led Health Informatics club at VIT Bhopal University. We bring together students across computing, artificial intelligence, biotechnology, and health sciences who want to use technology to solve real-world healthcare and wellness challenges.
            </p>
          </div>

          <div>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#141414] mb-2">
              Why It Was Established
            </h3>
            <p className="font-sans-body text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
              Healthcare innovation rarely happens in isolation. The club was established to bridge the gap between classroom theory and practical impact — giving students a dedicated space to build health-tech prototypes, explore clinical AI and analytics, engage with doctors and researchers, and champion public health awareness across campus through marathons, seminars, medical camps, and hackathons.
            </p>
          </div>

          <div>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#141414] mb-2">
              When It Was Established
            </h3>
            <p className="font-sans-body text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
              Health-O-Tech was established at VIT Bhopal University and has been actively hosting campus-wide initiatives documented since early 2023 — growing from awareness drives like World Health Day and National Doctor&apos;s Day into flagship speaker sessions, AdVITya technical competitions, GenAI healthcare hackathons, and annual fitness marathons.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Official Club Banner */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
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
