import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, Calendar, Users, CheckCircle2, Wrench } from 'lucide-react';
import { CATEGORY_META } from '../../lib/projectsData';
import { GitHubIcon } from '../ui/Icons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const catMeta = CATEGORY_META[project.category] || CATEGORY_META.ai;
  const Icon = catMeta.icon;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141414]/60 backdrop-blur-sm">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border-2 border-[#141414] shadow-[6px_6px_0px_#141414] p-6 sm:p-8 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div
          className={`absolute top-0 left-0 right-0 h-2 ${catMeta.accentBg} border-b-2 border-[#141414]`}
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 p-2 rounded-full bg-[var(--bg)] text-[#141414] border-2 border-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 pr-10 pt-2 mb-6">
          <div
            className={`w-13 h-13 nb-icon-circle ${catMeta.accentBg} text-[#141414] flex items-center justify-center shrink-0`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`font-sans-body text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 nb-badge ${project.statusBg} text-[#141414]`}
              >
                {project.status}
              </span>
              <span className="font-sans-body text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--bg)] border border-[#141414] text-[#141414] inline-flex items-center gap-1 tabular-nums">
                <Calendar className="w-3 h-3" />
                {project.year}
              </span>
              <span className="font-sans-body text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                {catMeta.label}
              </span>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#141414] tracking-[-0.02em]">
              {project.title}
            </h2>
            <p className="font-sans-body text-xs sm:text-sm font-bold text-[var(--text-muted)] mt-0.5">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Metrics Row */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3.5 nb-card-sm bg-[var(--bg)] text-center"
              >
                <div className="font-display font-extrabold text-lg sm:text-xl text-[#141414] tabular-nums">
                  {m.value}
                </div>
                <div className="font-sans-body text-[11px] font-bold text-[var(--text-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Problem & Solution */}
        <div className="space-y-4 mb-6">
          <div className="p-4 nb-card-sm bg-[var(--bg)]">
            <h3 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#141414] mb-1.5">
              Clinical / Technical Problem
            </h3>
            <p className="font-sans-body text-xs sm:text-sm text-[#141414] leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-4 nb-card-sm bg-white">
            <h3 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#141414] mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#141414]" />
              <span>Engineered Solution</span>
            </h3>
            <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-6">
          <h3 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#141414] mb-2.5 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            <span>Tech Stack & Tools</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className={`font-sans-body font-bold text-xs px-3 py-1 rounded-full border-2 border-[#141414] text-[#141414] ${catMeta.tagBg}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Contributors & Links Footer */}
        <div className="pt-4 border-t-2 border-[#141414]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-sans-body">
            <div className="w-8 h-8 nb-icon-circle bg-[var(--accent-mint)] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#141414]" />
            </div>
            <div>
              <div className="font-extrabold text-[#141414]">{project.lead}</div>
              {project.contributors && project.contributors.length > 0 && (
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {project.contributors.join(' • ')}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 nb-pill bg-[var(--accent-mint)] text-[#141414] font-sans-body font-extrabold text-xs nb-interactive-sm"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 nb-pill bg-[var(--accent-sky)] text-[#141414] font-sans-body font-extrabold text-xs nb-interactive-sm"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
