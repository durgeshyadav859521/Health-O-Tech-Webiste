import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Search, Layers, FlaskConical, Code2, ArrowRight, Info } from 'lucide-react';
import { PROJECT_CATEGORIES, TECHNICAL_PROJECTS } from '../lib/projectsData';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectModal from '../components/projects/ProjectModal';

export default function ProjectPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TECHNICAL_PROJECTS.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.lead.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, searchQuery]);

  const summaryMetrics = [
    {
      label: 'Total Builds',
      value: TECHNICAL_PROJECTS.length,
      icon: Layers,
      iconBg: 'bg-[var(--accent-sky)]',
    },
    {
      label: 'Live Prototypes',
      value: TECHNICAL_PROJECTS.filter((p) => p.status === 'Live Prototype').length,
      icon: Cpu,
      iconBg: 'bg-[var(--accent-mint)]',
    },
    {
      label: 'Research & Patents',
      value: TECHNICAL_PROJECTS.filter(
        (p) => p.status === 'Research Model' || p.status === 'Patent Pending' || p.status === 'Award Winner'
      ).length,
      icon: FlaskConical,
      iconBg: 'bg-[var(--accent-lavender)]',
    },
    {
      label: 'Open Source',
      value: TECHNICAL_PROJECTS.filter((p) => p.status === 'Open Source').length,
      icon: Code2,
      iconBg: 'bg-[var(--accent-amber)]',
    },
  ];

  return (
    <div className="min-h-screen text-[#141414] pt-10 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#141414] tracking-[-0.02em] mb-4"
          >
            TECHNICAL{' '}
            <span className="inline-block px-3 py-0.5 rounded-2xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[4px_4px_0px_#141414]">
              PROJECTS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="font-sans-body text-[var(--text-muted)] font-medium text-sm sm:text-base leading-relaxed"
          >
            Explore biomedical hardware prototypes, clinical AI diagnostic pipelines, and health informatics platforms engineered by the Health-O-Tech technical team.
          </motion.p>
        </div>

        {/* Demo Projects Notice Banner */}
        <div className="mb-8 p-4 rounded-2xl bg-[var(--accent-amber)]/65 border-2 border-[#141414] shadow-[4px_4px_0px_#141414] flex items-start sm:items-center gap-3">
          <div className="w-8 h-8 nb-icon-circle bg-white text-[#141414] flex items-center justify-center shrink-0">
            <Info className="w-4 h-4" />
          </div>
          <p className="font-sans-body text-xs sm:text-sm font-bold text-[#141414] leading-snug">
            Demo Showcase: The projects displayed below are sample/demo placeholders. Actual Health-O-Tech club projects will be uploaded here soon.
          </p>
        </div>

        {/* High-Contrast Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-10">
          {summaryMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="nb-card bg-white p-4 sm:p-5 flex items-center gap-3.5"
              >
                <div
                  className={`w-11 h-11 nb-icon-circle ${metric.iconBg} text-[#141414] flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#141414] tabular-nums leading-none">
                    {metric.value}
                  </div>
                  <div className="font-sans-body text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mt-1">
                    {metric.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter Tabs + Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {/* Pill-Shaped Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`font-sans-body font-bold text-xs px-4 py-2 nb-pill nb-interactive-sm cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-mint)] text-[#141414]'
                      : 'bg-white text-[#141414] hover:bg-[var(--surface-alt)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#141414] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search project, stack, or squad..."
              aria-label="Search technical projects"
              className="w-full pl-10 pr-4 py-2.5 nb-input text-xs sm:text-sm font-sans-body"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="nb-card bg-white p-12 text-center">
            <p className="font-display font-extrabold text-lg text-[#141414] mb-2">
              No matching projects found
            </p>
            <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] mb-5">
              Try clearing your search query or switching to All Projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 nb-pill bg-[var(--accent-mint)] text-[#141414] font-sans-body font-extrabold text-xs nb-interactive cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="flex"
                >
                  <ProjectCard project={project} onSelect={setSelectedProject} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Bottom Collaboration Banner */}
        <div className="mt-12 nb-card bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#141414]">
              Building with the Technical Team?
            </h2>
            <p className="font-sans-body text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              Have a biomedical prototype, AI diagnostic model, or health-tech build to feature here? Reach out to our technical leads.
            </p>
          </div>

          <Link
            to="/?subject=project-submission#join"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 nb-pill bg-[var(--accent-sky)] text-[#141414] font-sans-body font-extrabold text-xs sm:text-sm nb-interactive"
          >
            <span>Submit a Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Detailed Project Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
