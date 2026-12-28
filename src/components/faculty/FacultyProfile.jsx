import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Mail, MapPin, Quote, Sparkles, UserCheck } from 'lucide-react';

export default function FacultyProfile({ faculty, index = 0 }) {
  const [imageError, setImageError] = useState(false);

  if (!faculty) return null;

  const initials = faculty.name
    .replace(/^Dr\.?\s+/i, '')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="nb-card bg-white p-6 sm:p-8 lg:p-10 relative overflow-hidden"
    >
      {/* Top Color Accent Strip */}
      <div
        className={`absolute top-0 left-0 right-0 h-2 ${faculty.accentBg} border-b-2 border-[#141414]`}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start pt-2">
        {/* Left Column: Profile Photo + Quick Identity */}
        <div className="md:col-span-4 flex flex-col items-center md:items-start">
          <div className="relative w-full max-w-[260px] aspect-[4/4.3] rounded-2xl overflow-hidden border-2 border-[#141414] shadow-[4px_4px_0px_#141414] bg-[var(--bg)]">
            {faculty.photoUrl && !imageError ? (
              <img
                src={faculty.photoUrl}
                alt={`${faculty.name} — ${faculty.role}`}
                onError={() => setImageError(true)}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div
                className={`w-full h-full flex flex-col items-center justify-center ${faculty.accentBg} text-[#141414]`}
              >
                <span className="font-display font-extrabold text-5xl tracking-tight">
                  {initials}
                </span>
                <span className="font-sans-body text-xs font-bold uppercase tracking-wider mt-2">
                  {faculty.role}
                </span>
              </div>
            )}

            {/* Serial Badge Overlay */}
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white border-2 border-[#141414] shadow-[2px_2px_0px_#141414] font-display font-extrabold text-xs tabular-nums text-[#141414]">
              {faculty.serial}
            </div>
          </div>

          {/* Contact & Location Chips under Photo */}
          <div className="w-full max-w-[260px] mt-4 flex flex-col gap-2">
            <a
              href={`mailto:${faculty.email}`}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 nb-pill ${faculty.accentBg} text-[#141414] font-sans-body font-bold text-xs nb-interactive-sm`}
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{faculty.email}</span>
            </a>

            <div className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-full bg-[var(--bg)] border-2 border-[#141414] text-[#141414] font-sans-body font-semibold text-[11px]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{faculty.office}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Faculty Details */}
        <div className="md:col-span-8 flex flex-col justify-between h-full">
          <div>
            {/* Badges Row */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 nb-badge ${faculty.accentBg} font-sans-body font-extrabold text-[11px] uppercase tracking-wider text-[#141414]`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                {faculty.role}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg)] border-2 border-[#141414] font-sans-body font-bold text-[11px] uppercase tracking-wider text-[#141414]">
                <Award className="w-3.5 h-3.5" />
                {faculty.designation}
              </span>
            </div>

            {/* Name & Department */}
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#141414] tracking-[-0.02em] mb-1">
              {faculty.name}
            </h2>
            <p className="font-sans-body text-xs sm:text-sm font-bold text-[var(--text-muted)] mb-5">
              {faculty.department} • {faculty.institution}
            </p>

            {/* Quote Callout */}
            {faculty.quote && (
              <div className="mb-5 p-4 nb-card-sm bg-[var(--bg)] flex items-start gap-3">
                <div
                  className={`w-8 h-8 nb-icon-circle ${faculty.accentBg} flex items-center justify-center shrink-0 mt-0.5`}
                >
                  <Quote className="w-4 h-4 text-[#141414]" />
                </div>
                <p className="font-sans-body text-xs sm:text-sm font-semibold italic text-[#141414] leading-relaxed">
                  "{faculty.quote}"
                </p>
              </div>
            )}

            {/* About / Bio */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-[#141414]" />
                <h3 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#141414]">
                  Advisory & Mentorship Profile
                </h3>
              </div>
              <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {faculty.about}
              </p>
            </div>
          </div>

          {/* Research & Mentorship Focus Tags */}
          <div className="pt-4 border-t-2 border-[#141414]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {faculty.focusAreas.map((area) => (
                <span
                  key={area}
                  className={`font-sans-body font-bold text-[11px] px-3 py-1 rounded-full border border-[#141414] text-[#141414] ${faculty.tagBg}`}
                >
                  {area}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 font-sans-body font-bold text-[10px] uppercase tracking-wider text-[#141414] px-2.5 py-1 rounded-full bg-[var(--bg)] border border-[#141414]">
              <Sparkles className="w-3 h-3" />
              HOT Faculty Mentor
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
