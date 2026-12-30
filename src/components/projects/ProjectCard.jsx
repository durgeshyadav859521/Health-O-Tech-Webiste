import { ArrowUpRight, Calendar, Terminal } from 'lucide-react';
import { CATEGORY_META } from '../../lib/projectsData';
import { GitHubIcon } from '../ui/Icons';

export default function ProjectCard({ project, onSelect }) {
  const catMeta = CATEGORY_META[project.category] || CATEGORY_META.ai;
  const Icon = catMeta.icon;

  return (
    <article
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group nb-card nb-interactive bg-white p-6 sm:p-7 flex flex-col justify-between cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#141414]"
    >
      <div>
        {/* Top Row: Category Icon Circle + Status & Year Badges */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-11 h-11 nb-icon-circle ${catMeta.accentBg} text-[#141414] flex items-center justify-center shrink-0`}
            >
              <Icon className="w-5 h-5" />
            </div>
            <span className="font-sans-body text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {catMeta.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`font-sans-body text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 nb-badge ${project.statusBg} text-[#141414]`}
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Title & Tagline */}
        <h3 className="font-display font-extrabold text-xl text-[#141414] tracking-[-0.02em] mb-1">
          {project.title}
        </h3>
        <p className="font-sans-body text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3">
          {project.tagline}
        </p>

        {/* Summary */}
        <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed mb-5">
          {project.summary}
        </p>

        {/* Mini Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mb-5">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="p-2.5 rounded-xl bg-[var(--bg)] border-2 border-[#141414]"
              >
                <div className="font-display font-extrabold text-sm text-[#141414] tabular-nums truncate">
                  {m.value}
                </div>
                <div className="font-sans-body text-[10px] font-bold text-[var(--text-muted)] truncate">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom: Tech Stack & Actions */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className={`font-sans-body font-bold text-[10px] px-2.5 py-1 rounded-full border border-[#141414] text-[#141414] ${catMeta.tagBg}`}
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="font-sans-body font-bold text-[10px] px-2.5 py-1 rounded-full border border-[#141414] bg-[var(--bg)] text-[#141414] tabular-nums">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="pt-4 border-t-2 border-[#141414]/15 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1 text-[11px] font-bold text-[#141414] font-sans-body">
            <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
              <Calendar className="w-3.5 h-3.5" />
              {project.year}
            </span>
            <span className="text-[var(--text-muted)] shrink-0">•</span>
            <span className="flex items-center gap-1 min-w-0" title={project.lead}>
              <Terminal className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{project.lead}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} GitHub Repository`}
                className="p-2 rounded-full bg-[var(--bg)] border-2 border-[#141414] text-[#141414] hover:bg-[var(--accent-mint)] transition-colors"
                title="View Repository"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
              </a>
            )}
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#141414] text-white font-sans-body font-bold text-[11px] group-hover:bg-[var(--accent-mint)] group-hover:text-[#141414] border-2 border-[#141414] transition-colors">
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
