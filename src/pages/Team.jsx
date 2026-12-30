import { useState, useEffect, useMemo } from 'react';
import EraserHierarchyChart from '../components/team/EraserHierarchyChart';
import MemberCard from '../components/team/MemberCard';
import MemberModal from '../components/team/MemberModal';
import { fetchTeamData } from '../lib/teamData';
import { Search, Calendar, ChevronDown, LayoutGrid, Network } from 'lucide-react';

export default function TeamPage() {
  const [members, setMembers] = useState([]);
  const [tenures, setTenures] = useState([]);
  const [selectedTenure, setSelectedTenure] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState(null);
  const [mobileDeptFilter, setMobileDeptFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState('cards');

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      const res = await fetchTeamData(selectedTenure);
      if (isMounted) {
        setMembers(res.members || []);
        if (res.tenures && res.tenures.length > 0) {
          setTenures(res.tenures);
        }
        if (!selectedTenure && res.currentTenure) {
          setSelectedTenure(res.currentTenure);
        }
        setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, [selectedTenure]);

  // Filter members for live search mode (exclude vacant placeholder entries)
  const activeMembers = useMemo(
    () =>
      members.filter(
        (m) =>
          !m.is_vacant &&
          m.name &&
          !['vacant', 'position vacant', 'not assigned', 'tbd', 'n/a', 'none', 'unassigned'].includes(
            m.name.trim().toLowerCase()
          )
      ),
    [members]
  );

  const filteredMembers = activeMembers.filter((m) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return false;
    return (
      m.name?.toLowerCase().includes(query) ||
      m.role?.toLowerCase().includes(query) ||
      m.team_name?.toLowerCase().includes(query) ||
      m.branch?.toLowerCase().includes(query) ||
      m.batch?.toLowerCase().includes(query)
    );
  });

  const departmentsCount = new Set(
    activeMembers
      .filter((m) => m.level > 2 && m.team_name && !m.team_name.toLowerCase().includes('executive'))
      .map((m) => m.team_name)
  ).size || 7;

  // Group active members by department for mobile cards view
  const mobileDepartments = useMemo(() => {
    const depts = [];

    // 1. Executive Directorate first
    const execMembers = activeMembers
      .filter((m) => m.level <= 2 || m.team_name?.toLowerCase().includes('executive'))
      .sort((a, b) => (a.level ?? 0) - (b.level ?? 0));

    if (execMembers.length > 0) {
      depts.push({
        name: 'Executive Directorate',
        members: execMembers,
      });
    }

    // 2. Discover other unique departments in order of appearance
    const otherDepts = Array.from(
      new Set(
        activeMembers
          .filter((m) => m.level > 2 && m.team_name && !m.team_name.toLowerCase().includes('executive'))
          .map((m) => m.team_name)
      )
    );

    otherDepts.forEach((deptName) => {
      const deptMembers = activeMembers
        .filter((m) => m.team_name === deptName && m.level > 2)
        .sort((a, b) => (a.level ?? 5) - (b.level ?? 5));
      if (deptMembers.length > 0) {
        depts.push({
          name: deptName,
          members: deptMembers,
        });
      }
    });

    return depts;
  }, [activeMembers]);

  return (
    <div className="min-h-screen text-[#141414] pt-8 pb-20 px-3 sm:px-6 selection:bg-[var(--accent-mint)] selection:text-[#141414]">
      <div className="relative max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Section with Inspiring Text */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h1 className="font-display text-xl min-[400px]:text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.02em] text-[#141414] mb-3">
            LEADERSHIP{' '}
            <span className="inline-block px-2.5 py-0.5 rounded-xl bg-[var(--accent-mint)] border-2 border-[#141414] shadow-[3px_3px_0px_#141414]">
              ARCHITECTURE
            </span>
          </h1>

          <p className="font-sans-body text-[var(--text-muted)] font-medium text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            Meet the multi-disciplinary student engineers, clinical AI researchers, and builders orchestrating
            biomedical innovations, hackathons, and research projects at VIT Bhopal.
          </p>
        </div>

        {/* Action Bar: Scope Metrics, Batch/Tenure Dropdown & Search Bar */}
        <div className="w-full max-w-6xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6 px-2">
          {/* Left: Department Scope */}
          <div className="flex items-center gap-3 text-xs font-sans-body text-[#141414] self-start md:self-center">
            <span className="flex items-center gap-1.5 font-bold tabular-nums px-3 py-1 nb-badge bg-white">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-mint)] border border-[#141414]" />
              {departmentsCount} Core Departments
            </span>
            <span className="font-bold tabular-nums px-3 py-1 nb-badge bg-[var(--accent-lavender)]">
              {activeMembers.length > 0 ? `${activeMembers.length} Innovators` : '40+ Innovators'}
            </span>
          </div>

          {/* Right Controls: View Toggle + Batch Selector + Quick Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:ml-auto w-full md:w-auto">
            {/* Cards / Tree View Toggle */}
            <div
              className="inline-flex items-center p-1 rounded-full bg-white border-2 border-[#141414] shadow-[2px_2px_0px_#141414] self-start sm:self-auto"
              role="group"
              aria-label="Team view format"
            >
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans-body font-bold transition-colors cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-[var(--accent-mint)] text-[#141414] border border-[#141414]'
                    : 'text-[var(--text-muted)] hover:text-[#141414]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('tree')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans-body font-bold transition-colors cursor-pointer ${
                  viewMode === 'tree'
                    ? 'bg-[var(--accent-mint)] text-[#141414] border border-[#141414]'
                    : 'text-[var(--text-muted)] hover:text-[#141414]'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                <span>Tree</span>
              </button>
            </div>

            {/* Batch / Tenure Selector Box */}
            <div className="relative min-w-[200px]">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-1.5 text-[#141414] z-10">
                <Calendar className="w-4 h-4" />
              </div>
              <select
                value={selectedTenure}
                onChange={(e) => setSelectedTenure(e.target.value)}
                aria-label="Select Tenure Batch"
                className="w-full appearance-none pl-9 pr-8 py-2.5 nb-input text-xs sm:text-sm font-sans-body font-semibold cursor-pointer"
              >
                {tenures.length > 0 ? (
                  tenures.map((t) => (
                    <option key={t} value={t} className="bg-white text-[#141414]">
                      {t}
                    </option>
                  ))
                ) : (
                  <option value={selectedTenure || 'Current Batch'} className="bg-white text-[#141414]">
                    {selectedTenure || 'Current Batch (2025-26)'}
                  </option>
                )}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#141414] pointer-events-none" />
            </div>

            {/* Quick Search Bar */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#141414] z-10" />
              <input
                type="text"
                placeholder="Search leader, role, or branch..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 nb-input text-xs sm:text-sm font-sans-body"
              />
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="py-20 text-center text-[#141414]">
            <div className="w-7 h-7 border-2 border-[#141414] border-t-[var(--accent-mint)] rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-sans-body font-bold">Loading organization architecture...</p>
          </div>
        ) : searchQuery.trim() ? (
          /* Search Results */
          <div className="w-full max-w-4xl py-4">
            <h2 className="text-base font-display font-extrabold text-[#141414] mb-4 flex items-center justify-between">
              <span className="tabular-nums">Matching Members ({filteredMembers.length})</span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-sans-body font-bold px-3 py-1 nb-pill bg-white text-[#141414] nb-interactive cursor-pointer"
              >
                Clear Search
              </button>
            </h2>
            {filteredMembers.length === 0 ? (
              <div className="text-center py-12 text-[var(--text-muted)] text-sm font-sans-body font-medium">
                No members found matching "{searchQuery}".
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {filteredMembers.map((member) => (
                  <MemberCard
                    key={member.id}
                    member={member}
                    onClick={setSelectedMember}
                  />
                ))}
              </div>
            )}
          </div>
        ) : viewMode === 'tree' ? (
          /* ========================================================== */
          /* TREE VIEW: FLOWCHART HIERARCHY DIAGRAM                     */
          /* ========================================================== */
          <div className="w-full overflow-x-auto">
            <EraserHierarchyChart
              members={members}
              onSelectMember={setSelectedMember}
            />
          </div>
        ) : (
          /* ========================================================== */
          /* CARDS VIEW (DEFAULT): DEPARTMENT CARDS                     */
          /* ========================================================== */
          <div className="w-full max-w-6xl px-1 pt-2 pb-6">
            {/* Quick Department Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pb-2 mb-6 select-none">
              <button
                type="button"
                onClick={() => setMobileDeptFilter('ALL')}
                className={`px-3.5 py-1.5 nb-pill text-xs font-sans-body font-bold whitespace-nowrap nb-interactive-sm cursor-pointer tabular-nums ${
                  mobileDeptFilter === 'ALL'
                    ? 'bg-[var(--accent-mint)] text-[#141414]'
                    : 'bg-white text-[#141414]'
                }`}
              >
                All ({activeMembers.length})
              </button>
              {mobileDepartments.map((dept) => (
                <button
                  key={dept.name}
                  type="button"
                  onClick={() => setMobileDeptFilter(dept.name)}
                  className={`px-3.5 py-1.5 nb-pill text-xs font-sans-body font-bold whitespace-nowrap nb-interactive-sm cursor-pointer tabular-nums ${
                    mobileDeptFilter === dept.name
                      ? 'bg-[var(--accent-mint)] text-[#141414]'
                      : 'bg-white text-[#141414]'
                  }`}
                >
                  {dept.name} ({dept.members.length})
                </button>
              ))}
            </div>

            {/* Render Filtered Department Card Groups */}
            <div className="space-y-8">
              {mobileDepartments
                .filter(
                  (dept) =>
                    mobileDeptFilter === 'ALL' || mobileDeptFilter === dept.name
                )
                .map((dept) => (
                  <div key={dept.name} className="flex flex-col">
                    {/* Department Heading */}
                    <div className="flex items-center gap-2 mb-3.5">
                      <div className="w-2 h-5 rounded-full bg-[var(--accent-mint)] border border-[#141414]" />
                      <h2 className="font-display font-extrabold text-xs sm:text-sm tracking-wider text-[#141414] uppercase">
                        {dept.name}
                      </h2>
                      <span className="text-[11px] font-sans-body font-semibold text-[var(--text-muted)] tabular-nums">
                        • {dept.members.length} {dept.members.length === 1 ? 'member' : 'members'}
                      </span>
                    </div>

                    {/* Member Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {dept.members.map((member) => (
                        <MemberCard
                          key={member.id}
                          member={member}
                          onClick={setSelectedMember}
                        />
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Detail Popup Modal (Triggered when clicking any box/name) */}
      {selectedMember && (
        <MemberModal
          key={selectedMember.id}
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      )}
    </div>
  );
}
