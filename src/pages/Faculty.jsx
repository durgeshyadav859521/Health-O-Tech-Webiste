import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Users, ArrowRight } from 'lucide-react';
import FacultyProfile from '../components/faculty/FacultyProfile';
import { FACULTY_COORDINATORS } from '../lib/facultyData';

export default function FacultyPage() {
  return (
    <div className="min-h-screen text-[#141414] pt-10 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 bg-[var(--accent-sky)] nb-badge font-sans-body text-xs font-extrabold uppercase tracking-wider text-[#141414]"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Club Mentorship & Governance</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
          >
            FACULTY{' '}
            <span className="inline-block px-3 py-0.5 rounded-2xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[4px_4px_0px_#141414]">
              COORDINATORS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
          >
            Meet the faculty mentors guiding Health-O-Tech at VIT Bhopal University — bridging academic rigor, biomedical research, and student-led innovation.
          </motion.p>
        </div>

        {/* Sequential Faculty Profiles (One After the Other) */}
        <div className="flex flex-col gap-8">
          {FACULTY_COORDINATORS.map((faculty, idx) => (
            <FacultyProfile key={faculty.id} faculty={faculty} index={idx} />
          ))}
        </div>

        {/* Bottom Cross-Navigation Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-12 nb-card bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#141414]">
              Explore Our Student Leadership
            </h3>
            <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              View the full executive directorate and department teams working alongside our faculty coordinators.
            </p>
          </div>

          <Link
            to="/team"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 nb-pill bg-[var(--accent-lavender)] text-[#141414] font-sans-body font-extrabold text-xs sm:text-sm nb-interactive"
          >
            <Users className="w-4 h-4" />
            <span>View Team Hierarchy</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
