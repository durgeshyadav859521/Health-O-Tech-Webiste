import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Mail,
  MapPin,
  Quote,
  UserCheck,
} from 'lucide-react';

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
        {/* Left Column: Profile Photo + Name/School + Contact Pills */}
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
          </div>

          {/* Name & Short School Code under Image */}
          <div className="w-full max-w-[260px] mt-4 text-center md:text-left">
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#141414] tracking-[-0.02em] leading-tight">
              {faculty.name}
            </h2>
            <p className="font-sans-body text-xs font-bold text-[var(--text-muted)] mt-1">
              {faculty.schoolCode || faculty.department} • {faculty.institution}
            </p>
          </div>

          {/* Contact & Location Chips under Name */}
          <div className="w-full max-w-[260px] mt-3.5 flex flex-col gap-2">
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

        {/* Right Column: Structured Faculty Details */}
        <div className="md:col-span-8 flex flex-col justify-between h-full">
          <div>
            {/* Badges Row */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 mb-5">
              <span
                className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 nb-badge ${faculty.accentBg} font-sans-body font-extrabold text-xs sm:text-[13px] uppercase tracking-wider text-[#141414] whitespace-nowrap`}
              >
                <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                {faculty.role}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[var(--bg)] border-2 border-[#141414] font-sans-body font-bold text-xs sm:text-[13px] uppercase tracking-wider text-[#141414] whitespace-nowrap">
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                {faculty.designation}
              </span>
            </div>

            {/* Quote Callout */}
            {faculty.quote && (
              <div className="mb-5 p-4 nb-card-sm bg-[var(--bg)] flex items-start gap-3">
                <div
                  className={`w-8 h-8 nb-icon-circle ${faculty.accentBg} flex items-center justify-center shrink-0 mt-0.5`}
                >
                  <Quote className="w-4 h-4 text-[#141414]" />
                </div>
                <p className="font-sans-body text-xs sm:text-sm font-semibold italic text-[#141414] leading-relaxed">
                  &ldquo;{faculty.quote}&rdquo;
                </p>
              </div>
            )}

            {/* Overview */}
            {faculty.summary && (
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-[#141414]" />
                  <h3 className="font-display font-extrabold text-[13px] sm:text-sm uppercase tracking-wider text-[#141414]">
                    Profile Summary
                  </h3>
                </div>
                <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {faculty.summary}
                </p>
              </div>
            )}

            {/* Structured Education & Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Education */}
              {faculty.education && faculty.education.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-[var(--bg)] border-2 border-[#141414]">
                  <div className="flex items-center gap-1.5 mb-2">
                    <GraduationCap className="w-4 h-4 text-[#141414]" />
                    <h4 className="font-display font-extrabold text-[11px] uppercase tracking-wider text-[#141414]">
                      Education
                    </h4>
                  </div>
                  <ul className="space-y-1.5">
                    {faculty.education.map((edu) => (
                      <li key={`${edu.degree}-${edu.institution}`} className="font-sans-body text-xs text-[#141414] leading-snug">
                        <span className="font-extrabold">{edu.degree}</span>{' '}
                        <span className="text-[var(--text-muted)]">— {edu.institution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Research & Highlights */}
              {faculty.highlights && faculty.highlights.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-[var(--bg)] border-2 border-[#141414]">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Briefcase className="w-4 h-4 text-[#141414]" />
                    <h4 className="font-display font-extrabold text-[11px] uppercase tracking-wider text-[#141414]">
                      Research &amp; Highlights
                    </h4>
                  </div>
                  <ul className="space-y-1.5 list-disc list-inside">
                    {faculty.highlights.map((point) => (
                      <li key={point} className="font-sans-body text-xs text-[var(--text-muted)] leading-snug">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </motion.article>
  );
}
