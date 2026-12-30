import { useState, useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { LEVEL_CONFIG, getMemberPhotoCandidates } from '../../lib/teamData';

export default function MemberCard({ member, onClick }) {
  const [fallbackState, setFallbackState] = useState({ url: member.photo_url, idx: 0 });
  const config = LEVEL_CONFIG[member.level] || LEVEL_CONFIG[5];
  const IconComponent = config.icon;

  const photoCandidates = useMemo(
    () => getMemberPhotoCandidates(member.photo_url, 240),
    [member.photo_url]
  );
  const attemptIdx = fallbackState.url === member.photo_url ? fallbackState.idx : 0;
  const activePhotoUrl = photoCandidates[attemptIdx] || '';

  const isExecutive = member.level <= 2;
  const isLead = member.level === 4;

  const photoSize = isExecutive
    ? "w-12 h-12 sm:w-14 sm:h-14"
    : isLead
      ? "w-11 h-11"
      : "w-9 h-9";

  return (
    <button
      type="button"
      onClick={() => onClick && onClick(member)}
      className={`group relative flex items-center gap-3 text-left w-full nb-card nb-interactive bg-white cursor-pointer p-3 focus:outline-none`}
    >
      {/* Rounded-Corner Photo */}
      <div className="relative flex-shrink-0">
        <div
          className={`${photoSize} relative rounded-xl overflow-hidden border-2 border-[#141414] bg-[var(--bg)] flex items-center justify-center shadow-[2px_2px_0px_#141414]`}
        >
          {activePhotoUrl ? (
            <img
              src={activePhotoUrl}
              alt={member.name}
              referrerPolicy="no-referrer"
              onError={() =>
                setFallbackState({ url: member.photo_url, idx: attemptIdx + 1 })
              }
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[var(--accent-mint)] text-[#141414] font-extrabold text-sm">
              {member.name
                ? member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()
                : 'U'}
            </div>
          )}
        </div>
      </div>

      {/* Member Details */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${config.badgeBg}`}
          >
            <IconComponent className="w-2.5 h-2.5" />
            {member.role || 'Member'}
          </span>
        </div>

        <h3 className="text-[#141414] font-display font-extrabold text-sm sm:text-base tracking-tight truncate mt-1">
          {member.name}
        </h3>

        {member.branch ? (
          <p className="text-[11px] font-sans-body font-medium text-[var(--text-muted)] truncate">
            {member.branch}
          </p>
        ) : member.team_name ? (
          <p className="text-[11px] font-sans-body font-medium text-[var(--text-muted)] truncate">
            {member.team_name}
          </p>
        ) : null}
      </div>

      {/* Arrow Action Hint */}
      <div className="flex-shrink-0 text-[#141414] pl-1">
        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </button>
  );
}
