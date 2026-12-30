import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Mail, ExternalLink, Quote, Calendar, Cpu, Hash } from 'lucide-react';
import { LEVEL_CONFIG, getMemberPhotoCandidates } from '../../lib/teamData';
import { GitHubIcon, LinkedInIcon } from '../ui/Icons';
import DefaultAvatar from './DefaultAvatar';

export default function MemberModal({ member, onClose }) {
  const [fallbackState, setFallbackState] = useState({ url: member?.photo_url || '', idx: 0 });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const photoCandidates = useMemo(
    () => getMemberPhotoCandidates(member?.photo_url, 600),
    [member?.photo_url]
  );

  if (!member) return null;

  const attemptIdx = fallbackState.url === member.photo_url ? fallbackState.idx : 0;
  const activePhotoUrl = photoCandidates[attemptIdx] || '';

  const config = LEVEL_CONFIG[member.level] || LEVEL_CONFIG[5];
  const IconComponent = config.icon;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141414]/60 backdrop-blur-sm">
      {/* Backdrop click dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white border-2 border-[#141414] shadow-[6px_6px_0px_#141414] z-10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Colored Header Band */}
        <div className={`relative ${config.iconBg || 'bg-[var(--accent-mint)]'} px-6 sm:px-8 pt-5 pb-6`}>
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white text-[#141414] border-2 border-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Centered Top Level Pill */}
          <div className="flex justify-center mb-5">
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border-2 border-[#141414] bg-white text-[#141414] shadow-[2px_2px_0px_#141414]"
            >
              <IconComponent className="w-3.5 h-3.5" />
              {config.label}
            </span>
          </div>

          {/* Header Row: Name/Role Left + Overlapping Circular Photo Right (both mobile & desktop) */}
          <div className="flex flex-row items-end justify-between gap-3 sm:gap-4 relative z-10">
            <div className="text-left flex-1 min-w-0">
              <h3 className="font-display text-xl sm:text-3xl font-extrabold text-[#141414] tracking-[-0.02em] leading-tight">
                {member.name}
              </h3>
              <p className="font-sans-body text-[#141414] font-bold text-xs sm:text-base mt-1">
                {member.role}
              </p>
              {member.team_name && (
                <p className="font-sans-body text-[10px] sm:text-[11px] text-[#141414]/75 font-bold mt-0.5 uppercase tracking-wider">
                  {member.team_name}
                </p>
              )}
            </div>

            {/* Circular Profile Photo overlapping the two-tone seam */}
            <div className="relative shrink-0 self-end mr-1 sm:mr-2 -mb-12 sm:-mb-16">
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-[3px] border-white ring-2 ring-[#141414] bg-[var(--bg)] shadow-[4px_4px_0px_#141414] flex items-center justify-center">
                {activePhotoUrl ? (
                  <img
                    src={activePhotoUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFallbackState({ url: member.photo_url, idx: attemptIdx + 1 })
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <DefaultAvatar ariaLabel={`${member.name || 'Member'} default avatar`} />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom White Body: Quote + Academic Profile Badges + Links */}
        <div className="bg-white px-6 sm:px-8 pt-12 sm:pt-[72px] pb-6 sm:pb-8 flex flex-col items-start text-left">
          {member.tagline && (
            <div className="flex items-start gap-3 mb-5 w-full">
              <Quote className="w-5 h-5 text-[#141414]/40 shrink-0 mt-0.5" />
              <p className="font-sans-body font-medium italic text-xs sm:text-sm text-[#141414] leading-relaxed">
                "{member.tagline}"
              </p>
            </div>
          )}

          {(member.registration_number || member.batch || member.branch) && (
            <div className="flex flex-wrap items-center justify-center gap-2 mb-2 w-full">
              {member.branch && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-sky)]/35 border-2 border-[#141414] text-[11px] font-sans-body font-bold text-[#141414]">
                  <Cpu className="w-3 h-3" />
                  {member.branch}
                </span>
              )}
              {member.batch && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-mint)]/45 border-2 border-[#141414] text-[11px] font-sans-body font-bold text-[#141414] tabular-nums">
                  <Calendar className="w-3 h-3" />
                  Batch {member.batch}
                </span>
              )}
              {member.registration_number && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--accent-lavender)]/45 border-2 border-[#141414] text-[11px] font-sans-body font-bold text-[#141414] tabular-nums">
                  <Hash className="w-3 h-3" />
                  {member.registration_number}
                </span>
              )}
            </div>
          )}

          {/* Contact & Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-5 pt-5 border-t-2 border-[#141414]/15 w-full">
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-2 px-4 py-2 nb-pill bg-[var(--accent-mint)] text-xs font-extrabold text-[#141414] nb-interactive-sm"
              >
                <Mail className="w-4 h-4 text-[#141414]" />
                <span>Email</span>
              </a>
            )}
            {member.linkedin_url && (
              <a
                href={member.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 nb-pill bg-[var(--accent-sky)] text-xs font-extrabold text-[#141414] nb-interactive-sm"
              >
                <LinkedInIcon className="w-4 h-4 text-[#141414]" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-[#141414]" />
              </a>
            )}
            {member.github_url && (
              <a
                href={member.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 nb-pill bg-[var(--accent-lavender)] text-xs font-extrabold text-[#141414] nb-interactive-sm"
              >
                <GitHubIcon className="w-4 h-4 text-[#141414]" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-[#141414]" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
