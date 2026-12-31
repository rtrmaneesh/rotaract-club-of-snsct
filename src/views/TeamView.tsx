import { useState, useMemo, type MouseEvent } from 'react';
import { useClubData } from '../context/ClubDataContext';
import { BoardMember, GeneralBoardMember } from '../types';
import ImageWithFallback from '../components/ImageWithFallback';
import MemberDetailModal from '../components/MemberDetailModal';
import {
  Search,
  Mail,
  Linkedin,
  X,
  ArrowRight,
  LayoutGrid,
  List,
  Layers,
  Pencil,
} from 'lucide-react';

type AnyMember = BoardMember | GeneralBoardMember;

interface TeamViewProps {
  onOpenJoin: () => void;
}

type ViewMode = 'grid' | 'grouped' | 'list';

export default function TeamView({ onOpenJoin }: TeamViewProps) {
  const { boardMembers, generalBoardMembers, isEditorUnlocked, openManager } = useClubData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedMemberData, setSelectedMemberData] = useState<{
    member: AnyMember;
    anchorRect: DOMRect | null;
  } | null>(null);

  const handleOpenMember = (member: AnyMember, e?: MouseEvent) => {
    const target = e?.currentTarget as HTMLElement | undefined;
    const card = target ? ((target.closest('[data-member-card]') || target) as HTMLElement) : null;
    const rect = card ? card.getBoundingClientRect() : target ? target.getBoundingClientRect() : null;
    setSelectedMemberData({ member, anchorRect: rect });
  };

  const allMembers = useMemo(() => {
    return [...boardMembers, ...generalBoardMembers];
  }, [boardMembers, generalBoardMembers]);

  const categories = [
    'All',
    'Executive Council',
    'Faculty Coordinator',
    'Chairs & Directorships',
    'Finance & Accounts',
    'Avenue Leadership',
    'Past Leadership',
  ];

  const filteredMembers = useMemo(() => {
    return allMembers.filter((m) => {
      let matchesCategory = true;
      if (selectedCategory === 'Faculty Coordinator' || selectedCategory === 'Faculty Coordinators') {
        matchesCategory =
          m.category === 'Faculty Coordinators' ||
          m.role.toLowerCase().includes('faculty') ||
          m.department.toLowerCase().includes('faculty') ||
          ('badges' in m && m.badges?.some((b) => b.toLowerCase().includes('faculty')));
      } else if (
        selectedCategory === 'Chairs & Directorships' ||
        selectedCategory === 'Chairs' ||
        selectedCategory === 'Chair'
      ) {
        matchesCategory =
          m.role.toLowerCase().includes('chair') ||
          m.role.toLowerCase().includes('head') ||
          m.role.toLowerCase().includes('contact') ||
          m.role.toLowerCase().includes('arms') ||
          m.role.toLowerCase().includes('dpp') ||
          ('highlightLevel' in m && m.highlightLevel === 'chair') ||
          (m.category ? m.category.toLowerCase().includes('chair') : false);
      } else if (selectedCategory === 'Executive Council') {
        matchesCategory =
          m.category === 'President' ||
          m.category === 'Communications' ||
          m.role.toLowerCase().includes('president') ||
          m.role.toLowerCase().includes('secretar');
      } else if (selectedCategory === 'Finance & Accounts') {
        matchesCategory =
          m.category === 'Finance & Accounts' ||
          m.role.toLowerCase().includes('treasurer') ||
          m.department.toLowerCase().includes('finance') ||
          m.department.toLowerCase().includes('account');
      } else if (selectedCategory === 'Avenue Leadership') {
        matchesCategory =
          m.category === 'Avenue Leadership' ||
          (m.role.toLowerCase().includes('director') && !m.role.toLowerCase().includes('dpp'));
      } else if (selectedCategory === 'Past Leadership' || selectedCategory === 'Mentorship & Guidance') {
        matchesCategory =
          m.category === 'Past Leadership' ||
          m.category === 'Mentorship & Guidance' ||
          m.role.toLowerCase().includes('past president') ||
          m.role.toLowerCase().includes('ipp') ||
          m.role.toLowerCase().includes('liaison') ||
          m.department.toLowerCase().includes('past');
      }

      const q = searchQuery.toLowerCase();
      const matchesSearch =
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        ('bio' in m && m.bio ? m.bio.toLowerCase().includes(q) : false);

      return matchesCategory && matchesSearch;
    });
  }, [allMembers, selectedCategory, searchQuery]);

  const groupedSections = useMemo(() => {
    const groups: { title: string; category: string; description: string; members: AnyMember[] }[] = [
      {
        title: 'Executive Council',
        category: 'President',
        description: 'President, Secretariat, and principal officers guiding club governance.',
        members: filteredMembers.filter(
          (m) =>
            m.category === 'President' ||
            m.category === 'Communications' ||
            m.category === 'Secretariat Administration' ||
            m.role.toLowerCase().includes('president') ||
            m.role.toLowerCase().includes('secretar')
        ),
      },
      {
        title: 'Faculty Coordinators',
        category: 'Faculty Coordinators',
        description: 'Institutional faculty advisors guiding campus initiatives and student leadership.',
        members: filteredMembers.filter(
          (m) =>
            m.category === 'Faculty Coordinators' ||
            m.role.toLowerCase().includes('faculty') ||
            m.department.toLowerCase().includes('faculty')
        ),
      },
      {
        title: 'Past Leadership',
        category: 'Past Leadership',
        description: 'Immediate Past President and Past Presidents offering continuity and guidance.',
        members: filteredMembers.filter(
          (m) =>
            m.category === 'Past Leadership' ||
            m.category === 'Mentorship & Guidance' ||
            m.role.toLowerCase().includes('past president') ||
            m.role.toLowerCase().includes('ipp') ||
            m.role.toLowerCase().includes('liaison') ||
            m.department.toLowerCase().includes('past')
        ),
      },
      {
        title: 'Finance & Accounts',
        category: 'Finance & Accounts',
        description: 'Budgeting, accounts, and financial transparency.',
        members: filteredMembers.filter(
          (m) => m.category === 'Finance & Accounts' || m.role.toLowerCase().includes('treasurer')
        ),
      },
      {
        title: 'Avenue Leadership',
        category: 'Avenue Leadership',
        description: 'Directors leading Club, Community, Professional, and International Service.',
        members: filteredMembers.filter(
          (m) =>
            m.category === 'Avenue Leadership' ||
            (m.role.toLowerCase().includes('director') && !m.role.toLowerCase().includes('dpp'))
        ),
      },
      {
        title: 'Chairs & Specialized Officers',
        category: 'Chairs & Directorships',
        description: 'Chairs overseeing project execution, editorial, media, blood donor cell, and PR.',
        members: filteredMembers.filter(
          (m) =>
            m.category === 'Chairs & Directorships' ||
            m.role.toLowerCase().includes('chair') ||
            m.role.toLowerCase().includes('head') ||
            m.role.toLowerCase().includes('contact') ||
            m.role.toLowerCase().includes('arms') ||
            m.role.toLowerCase().includes('dpp')
        ),
      },
    ];

    return groups.filter((g) => g.members.length > 0);
  }, [filteredMembers]);

  const renderMemberCard = (member: AnyMember, keyPrefix: string, idx: number) => {
    const initials = member.name
      .replace(/^Rtr\.\s*/i, '')
      .split(' ')
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <article
        key={`${keyPrefix}-${member.id || idx}-${idx}`}
        id={`${keyPrefix}-card-${member.id}`}
        data-member-card="true"
        onClick={(e) => handleOpenMember(member, e)}
        className="group cursor-pointer flex flex-col h-full"
      >
        <div className="w-full aspect-[4/5] rounded-lg overflow-hidden bg-slate-100 border border-slate-200 mb-3.5 relative">
          <ImageWithFallback
            src={member.photoUrl}
            fallbackSrc="/assets/team/president.jpg"
            alt={member.name}
            avatarInitials={initials}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {isEditorUnlocked && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openManager('team', member.id);
              }}
              aria-label={`Edit or delete ${member.name}`}
              className="absolute top-2 right-2 inline-flex items-center gap-1 bg-slate-950/85 text-white text-[11px] font-medium px-2 py-1 rounded hover:bg-[#002855] cursor-pointer"
            >
              <Pencil className="w-3 h-3 text-[#F7A81B]" />
              <span>Edit</span>
            </button>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between gap-2">
          <div>
            <h3 className="font-semibold text-[15px] text-slate-950 leading-snug group-hover:text-[#002855] transition-colors">
              {member.name}
            </h3>
            <p className="text-xs font-medium text-[#002855] mt-0.5 leading-snug">
              {member.role}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {member.category}
            </p>
          </div>

          <div className="pt-2 flex items-center gap-3 text-slate-400">
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                onClick={(e) => e.stopPropagation()}
                className="hover:text-[#002855] transition-colors"
                title={`Email ${member.name}`}
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="hover:text-[#002855] transition-colors"
                title={`${member.name} on LinkedIn`}
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 relative">
        {isEditorUnlocked && (
          <button
            type="button"
            onClick={() => openManager('team')}
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-[#002855] text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-[#001d3d] cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#F7A81B]" />
            <span>Manage Team &amp; Photos</span>
          </button>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Leadership Directory &middot; Tenure 2026&ndash;27
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight">
            Our Team
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Meet the {allMembers.length} executive officers, faculty coordinators, avenue directors, and chairs leading Rotaract Club of SNS College of Technology.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">

        {/* Controls Bar */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, or department..."
                className="w-full pl-9 pr-9 py-2.5 bg-white border border-slate-300 rounded-md text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#002855] focus:outline-hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4">
              <span className="text-xs text-slate-500 tabular-nums">
                {filteredMembers.length} members
              </span>

              <div className="inline-flex items-center border border-slate-300 rounded-md bg-white overflow-hidden">
                {(
                  [
                    { id: 'grid', icon: LayoutGrid, label: 'Grid' },
                    { id: 'grouped', icon: Layers, label: 'Groups' },
                    { id: 'list', icon: List, label: 'List' },
                  ] as const
                ).map((mode) => {
                  const Icon = mode.icon;
                  const active = viewMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      id={`view-mode-${mode.id}`}
                      type="button"
                      onClick={() => setViewMode(mode.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#002855] text-white'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Underline Category Tabs */}
          <div className="flex items-center gap-6 border-b border-slate-200 overflow-x-auto scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={`team-cat-${cat}`}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative pb-3 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#002855] font-semibold'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {cat}
                  {isSelected && (
                    <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredMembers.length === 0 && (
          <div className="py-16 text-center space-y-3">
            <p className="text-sm text-slate-600">No members matched your search.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-sm font-semibold text-[#002855] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Grid View */}
        {viewMode === 'grid' && filteredMembers.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filteredMembers.map((member, idx) => renderMemberCard(member, 'team-grid', idx))}
          </div>
        )}

        {/* Grouped View */}
        {viewMode === 'grouped' && filteredMembers.length > 0 && (
          <div className="space-y-14">
            {groupedSections.map((section) => (
              <div key={section.category} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <h2 className="text-xl font-bold text-slate-950">{section.title}</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{section.description}</p>
                  </div>
                  <span className="text-xs text-slate-500 tabular-nums shrink-0">
                    {section.members.length} members
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                  {section.members.map((member, idx) =>
                    renderMemberCard(member, `grouped-${section.category}`, idx)
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && filteredMembers.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
            {filteredMembers.map((member, idx) => {
              const initials = member.name
                .replace(/^Rtr\.\s*/i, '')
                .split(' ')
                .map((n) => n[0])
                .filter(Boolean)
                .slice(0, 2)
                .join('')
                .toUpperCase();

              return (
                <div
                  key={`team-list-${member.id || idx}-${idx}`}
                  data-member-card="true"
                  onClick={(e) => handleOpenMember(member, e)}
                  className="px-4 sm:px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-md overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      <ImageWithFallback
                        src={member.photoUrl}
                        fallbackSrc="/assets/team/president.jpg"
                        alt={member.name}
                        avatarInitials={initials}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm text-slate-950 truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs text-[#002855] truncate">{member.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden sm:inline text-xs text-slate-500">
                      {member.category}
                    </span>
                    <div className="flex items-center gap-2.5 text-slate-400">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="hover:text-[#002855]"
                          title={`Email ${member.name}`}
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="hover:text-[#002855]"
                          title="LinkedIn"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Quiet CTA */}
        <div className="pt-10 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-950">Want to join the team?</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Open to all undergraduate and postgraduate students of SNSCT.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenJoin}
            className="self-start sm:self-auto bg-[#002855] hover:bg-[#001d3d] text-white text-sm font-medium px-5 py-2.5 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Join Us</span>
            <ArrowRight className="w-4 h-4 text-[#F7A81B]" />
          </button>
        </div>

      </div>

      <MemberDetailModal
        member={selectedMemberData?.member ?? null}
        anchorRect={selectedMemberData?.anchorRect ?? null}
        onClose={() => setSelectedMemberData(null)}
      />
    </div>
  );
}
