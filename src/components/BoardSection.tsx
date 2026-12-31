import { useState, useMemo, type MouseEvent } from 'react';
import { useClubData } from '../context/ClubDataContext';
import ImageWithFallback from './ImageWithFallback';
import MemberDetailModal from './MemberDetailModal';
import { 
  Users, 
  Crown, 
  Award, 
  ShieldCheck, 
  Search, 
  X, 
  Mail, 
  Linkedin, 
  Instagram, 
  Briefcase,
  ChevronRight,
  Sparkles,
  Quote
} from 'lucide-react';
import { BoardMember, GeneralBoardMember } from '../types';

type AnyMember = BoardMember | GeneralBoardMember;

// Avatar component reading from photo URL or local paths with fallback on genuine failure
function MemberAvatar({
  name,
  photoUrl,
  size = 'md',
  isPresident = false
}: {
  name: string;
  photoUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'president' | 'modal' | 'featured';
  isPresident?: boolean;
}) {
  const dimensionClasses = {
    sm: 'w-12 h-12 rounded-xl',
    md: 'w-16 h-16 sm:w-20 sm:h-20 rounded-xl',
    lg: 'w-20 h-20 sm:w-24 sm:h-24 rounded-2xl',
    featured: 'w-32 h-32 sm:w-36 sm:h-36 rounded-2xl',
    president: 'w-36 h-36 sm:w-40 sm:h-40 rounded-2xl',
    modal: 'w-32 h-32 sm:w-36 sm:h-36 rounded-2xl'
  }[size];

  return (
    <div className={`relative shrink-0 overflow-hidden bg-slate-100 ${dimensionClasses} ${isPresident ? 'border-2 border-[#002855] shadow-md' : 'border border-slate-200 shadow-2xs'}`}>
      <ImageWithFallback
        src={photoUrl}
        fallbackSrc="/assets/team/president.jpg"
        alt={name}
        avatarInitials={name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
}

interface MemberCardProps {
  member: AnyMember;
  isGeneralBoard?: boolean;
  onOpenDetails?: (member: AnyMember, e?: MouseEvent) => void;
  key?: string | number;
}

// Compact Member Card used in the Full Roster Modal
function MemberCard({
  member,
  isGeneralBoard = false,
  onOpenDetails
}: MemberCardProps) {
  return (
    <div
      id={`member-card-${member.id}`}
      data-member-card="true"
      className="group relative bg-white border border-slate-200 rounded-xl p-4 transition-all duration-200 shadow-2xs hover:shadow-md flex flex-col justify-between overflow-hidden"
    >
      {/* Top Main Row */}
      <div className="flex items-start gap-3.5">
        <div 
          onClick={(e) => onOpenDetails?.(member, e)}
          title={`Click to view ${member.name}'s profile`}
          className="relative shrink-0 cursor-pointer group/avatar"
        >
          <MemberAvatar
            name={member.name}
            photoUrl={member.photoUrl}
            size="md"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded tracking-wider ${
              isGeneralBoard 
                ? 'text-slate-600 bg-slate-100 border border-slate-200' 
                : 'text-[#002855] bg-blue-50 border border-blue-100 font-extrabold'
            }`}>
              {'category' in member && member.category ? member.category : isGeneralBoard ? 'General Board' : 'Board Member'}
            </span>
          </div>

          <h4 
            onClick={(e) => onOpenDetails?.(member, e)}
            className="font-extrabold text-sm text-slate-950 truncate cursor-pointer hover:text-[#002855] transition-colors"
          >
            {member.name}
          </h4>
          
          <p className="text-xs text-slate-600 font-semibold mt-0.5 leading-snug break-words">
            {member.role}
          </p>

          {member.department && (
            <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1 truncate font-medium">
              <Briefcase className="w-3 text-[#002855] shrink-0" />
              <span>{member.department}</span>
            </p>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 overflow-hidden">
          {member.badges && member.badges.length > 0 ? (
            <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200 font-medium truncate max-w-[130px]">
              {member.badges[0]}
            </span>
          ) : (
            <span className="text-[10px] text-slate-400 font-mono">
              2026–2027
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              onClick={(e) => e.stopPropagation()}
              title={`Email ${member.name}`}
              className="p-1.5 rounded-md bg-slate-100 hover:bg-[#002855] hover:text-white text-slate-600 transition-colors"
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
              title="LinkedIn Profile"
              className="p-1.5 rounded-md bg-slate-100 hover:bg-[#002855] hover:text-white text-slate-600 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BoardSection() {
  const { boardMembers, generalBoardMembers, clubInfo } = useClubData();
  const [showAllModal, setShowAllModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'board' | 'chairs' | 'faculty' | 'general'>('all');
  const [selectedMemberData, setSelectedMemberData] = useState<{ member: AnyMember; anchorRect: DOMRect | null } | null>(null);

  const handleOpenMember = (member: AnyMember, e?: MouseEvent) => {
    const target = e?.currentTarget as HTMLElement | undefined;
    const card = target ? (target.closest('[data-member-card]') || target) as HTMLElement : null;
    const rect = card ? card.getBoundingClientRect() : (target ? target.getBoundingClientRect() : null);
    setSelectedMemberData({ member, anchorRect: rect });
  };

  // The 3 Key Executive Leaders shown on homepage:
  // 1. President (Rtr. Smiyla Christy S E)
  // 2. Secretary - Admin (Rtr. Vishal P C)
  // 3. Secretary - Comm (Rtr. Vishmitha B)
  const president = boardMembers.find(m => m.role.toLowerCase() === 'president' || m.highlightLevel === 'president') || boardMembers[0];
  const secAdmin = boardMembers.find(m => m.name.toLowerCase().includes('vishal') || m.role.toLowerCase().includes('secretariat')) || boardMembers[1] || boardMembers[0];
  const secComm = boardMembers.find(m => m.name.toLowerCase().includes('vishmitha') || m.role.toLowerCase().includes('communications')) || boardMembers[2] || boardMembers[0];

  const homepageLeaders = [
    {
      member: president,
      label: 'President',
      badgeClass: 'bg-[#002855] text-white',
      accentBorder: 'border-2 border-[#002855]'
    },
    {
      member: secAdmin,
      label: 'Secretariat Administration',
      badgeClass: 'bg-blue-50 text-[#002855] border border-blue-200',
      accentBorder: 'border border-slate-200 hover:border-[#002855]'
    },
    {
      member: secComm,
      label: 'Secretary Communications',
      badgeClass: 'bg-blue-50 text-[#002855] border border-blue-200',
      accentBorder: 'border border-slate-200 hover:border-[#002855]'
    }
  ];

  // Full Roster Filter Logic
  const filteredBoardMembers = useMemo(() => {
    if (!searchQuery.trim()) return boardMembers;
    const q = searchQuery.toLowerCase().trim();
    return boardMembers.filter(
      (m) => 
        m.name.toLowerCase().includes(q) || 
        m.role.toLowerCase().includes(q) || 
        (m.category && m.category.toLowerCase().includes(q)) ||
        (m.department && m.department.toLowerCase().includes(q))
    );
  }, [searchQuery, boardMembers]);

  const filteredGeneralBoardMembers = useMemo(() => {
    if (!searchQuery.trim()) return generalBoardMembers;
    const q = searchQuery.toLowerCase().trim();
    return generalBoardMembers.filter(
      (m) => 
        m.name.toLowerCase().includes(q) || 
        m.role.toLowerCase().includes(q) || 
        (m.department && m.department.toLowerCase().includes(q))
    );
  }, [searchQuery, generalBoardMembers]);

  const filteredChairs = useMemo(() => {
    const all = [...boardMembers, ...generalBoardMembers];
    const chairs = all.filter(m => 
      m.role.toLowerCase().includes('chair') || 
      ('highlightLevel' in m && m.highlightLevel === 'chair') ||
      (m.category ? m.category.toLowerCase().includes('chair') : false)
    );
    if (!searchQuery.trim()) return chairs;
    const q = searchQuery.toLowerCase().trim();
    return chairs.filter(
      (m) => 
        m.name.toLowerCase().includes(q) || 
        m.role.toLowerCase().includes(q) || 
        (m.department && m.department.toLowerCase().includes(q))
    );
  }, [searchQuery, boardMembers, generalBoardMembers]);

  const filteredFacultyMembers = useMemo(() => {
    const all = [...boardMembers, ...generalBoardMembers];
    const faculty = all.filter(m => 
      m.role.toLowerCase().includes('faculty') || 
      m.department.toLowerCase().includes('faculty') ||
      m.category === 'Faculty Coordinators' ||
      ('badges' in m && m.badges?.some(b => b.toLowerCase().includes('faculty')))
    );
    if (!searchQuery.trim()) return faculty;
    const q = searchQuery.toLowerCase().trim();
    return faculty.filter(
      (m) => 
        m.name.toLowerCase().includes(q) || 
        m.role.toLowerCase().includes(q) || 
        (m.department && m.department.toLowerCase().includes(q))
    );
  }, [searchQuery, boardMembers, generalBoardMembers]);

  const filteredTotal = filteredBoardMembers.length + filteredGeneralBoardMembers.length;
  const totalBoardCount = boardMembers.length + generalBoardMembers.length;

  return (
    <section id="board" className="py-14 sm:py-20 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-[#002855] uppercase tracking-widest flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#002855]" />
                <span>Executive Leadership</span>
              </span>
              <span className="text-[11px] bg-blue-50 text-[#002855] border border-blue-200 px-2.5 py-0.5 rounded-full font-bold">
                Rotaract SNSCT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Club President &amp; Secretariat
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl font-medium leading-relaxed">
              Meet the executive leaders steering the Rotaract Club of SNS College of Technology under the theme <strong className="text-slate-900">&ldquo;{clubInfo.tenureTheme}&rdquo;</strong>.
            </p>
          </div>

          {/* Action to Open Complete Team Modal */}
          <button
            type="button"
            id="view-all-board-members-header-btn"
            onClick={() => setShowAllModal(true)}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-[#002855] text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-sm cursor-pointer self-start lg:self-auto"
          >
            <Users className="w-4 h-4 text-[#F7A81B]" />
            <span>View All Board Members ({totalBoardCount})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* HOMEPAGE TEAM CARDS (ONLY President, Secretary Admin, Secretary Comm)     */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {homepageLeaders.map(({ member, label, badgeClass, accentBorder }, idx) => (
            <div
              key={`home-leader-${idx}-${member.id || idx}`}
              id={`homepage-leader-${member.id}`}
              data-member-card="true"
              className={`bg-white rounded-2xl ${accentBorder} p-6 sm:p-7 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`text-[11px] font-black uppercase px-3 py-1 rounded-lg tracking-wider ${badgeClass}`}>
                    {label}
                  </span>
                  <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                    Executive
                  </span>
                </div>

                {/* Portrait & Profile Info - Clickable */}
                <div className="flex flex-col items-center text-center space-y-3.5 my-2">
                  <div 
                    onClick={(e) => handleOpenMember(member, e)}
                    title={`Click to view ${member.name}'s profile`}
                    className="relative cursor-pointer group/avatar"
                  >
                    <MemberAvatar
                      name={member.name}
                      photoUrl={member.photoUrl}
                      size="featured"
                      isPresident={idx === 0}
                    />
                    {idx === 0 && (
                      <div className="absolute -bottom-2 -right-1 bg-[#F7A81B] text-slate-950 p-1.5 rounded-lg shadow-sm">
                        <Crown className="w-4 h-4" />
                      </div>
                    )}
                  </div>

                  <div 
                    onClick={(e) => handleOpenMember(member, e)}
                    className="cursor-pointer group/name"
                  >
                    <h3 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight leading-tight group-hover/name:text-[#002855] transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-[#002855] mt-0.5">
                      {member.role}
                    </p>
                    {member.department && (
                      <p className="text-xs text-slate-500 mt-1 flex items-center justify-center gap-1 font-medium">
                        <Briefcase className="w-3 h-3 text-slate-400" />
                        <span>{member.department}</span>
                      </p>
                    )}
                  </div>

                  <div 
                    onClick={(e) => handleOpenMember(member, e)}
                    className="mt-3 bg-slate-50 p-3 rounded-xl border border-slate-100/90 cursor-pointer hover:bg-slate-100 hover:border-slate-200 transition-colors w-full text-left"
                  >
                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#002855] mb-1">
                      <Quote className="w-2.5 h-2.5 text-[#002855] shrink-0" />
                      <span>Leadership Statement</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal italic break-words">
                      &ldquo;{member.bio}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      onClick={(e) => e.stopPropagation()}
                      title={`Email ${member.name}`}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-[#002855] hover:text-white text-slate-700 transition-colors"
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
                      title="LinkedIn Profile"
                      className="p-2 rounded-lg bg-slate-100 hover:bg-[#002855] hover:text-white text-slate-700 transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      title="Instagram Profile"
                      className="p-2 rounded-lg bg-slate-100 hover:bg-pink-600 hover:text-white text-slate-700 transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <button
                  onClick={(e) => handleOpenMember(member, e)}
                  className="text-xs font-bold text-[#002855] hover:text-blue-900 flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <span>Profile</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Large Prominent View All Board Members Callout */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left shadow-2xs">
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-[#F7A81B]" />
              <h4 className="text-base sm:text-lg font-black text-slate-950">
                Complete Board of Directors &amp; Avenue Chairs
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 font-normal max-w-xl">
              Explore the entire team directory including Avenue Directors, Executive Officers, DPP, and General Board Chairs.
            </p>
          </div>

          <button
            type="button"
            id="view-all-board-members-cta-btn"
            onClick={() => setShowAllModal(true)}
            className="bg-[#002855] hover:bg-[#001d3d] text-white px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-colors shadow-2xs inline-flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Users className="w-4 h-4 text-[#F7A81B]" />
            <span>View All Board Members</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* FULL TEAM ROSTER MODAL (Opens on "View All Board Members")                */}
      {/* ========================================================================= */}
      {showAllModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setShowAllModal(false)}
        >
          <div 
            className="bg-[#0B0F19] text-white border border-slate-800/90 rounded-2xl sm:rounded-3xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-2xl shadow-cyan-950/30 relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-800 flex items-center justify-between bg-gradient-to-br from-[#002855] via-[#001f42] to-[#0a0f1d] relative">
              <div className="absolute top-0 right-0 w-64 h-32 bg-sky-500/10 blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#002855] bg-[#F7A81B] px-2.5 py-0.5 rounded-full">
                    Official Directory
                  </span>
                  <span className="text-xs text-sky-200 font-semibold">
                    Tenure 2026–2027
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                  Board of Directors &amp; General Board
                </h3>
              </div>

              <button
                onClick={() => setShowAllModal(false)}
                aria-label="Close Team Modal"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-all cursor-pointer border border-white/10 relative z-10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Controls (Search & Filter Tabs) */}
            <div className="p-4 sm:p-5 border-b border-slate-800/80 bg-[#080C14] space-y-3 shrink-0">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by leader name, designation, or department..."
                    className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm rounded-xl border border-slate-700 bg-slate-900 text-white focus:border-[#F7A81B] focus:ring-1 focus:ring-[#F7A81B] focus:outline-hidden transition-all placeholder:text-slate-500"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl shrink-0 border border-slate-800">
                  <button
                    onClick={() => setActiveTab('all')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      activeTab === 'all'
                        ? 'bg-[#F7A81B] text-[#002855]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    All ({filteredTotal})
                  </button>
                  <button
                    onClick={() => setActiveTab('board')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      activeTab === 'board'
                        ? 'bg-[#F7A81B] text-[#002855]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Board ({filteredBoardMembers.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('faculty')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      activeTab === 'faculty'
                        ? 'bg-[#F7A81B] text-[#002855]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Faculty ({filteredFacultyMembers.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('chairs')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      activeTab === 'chairs'
                        ? 'bg-[#F7A81B] text-[#002855]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Chairs ({filteredChairs.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('general')}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                      activeTab === 'general'
                        ? 'bg-[#F7A81B] text-[#002855]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    General Board ({filteredGeneralBoardMembers.length})
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Members Grid */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-8 bg-[#0B0F19]">
              {activeTab === 'faculty' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h4 className="text-base font-black text-white flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                      <span>Faculty Coordinators &amp; Advisors ({filteredFacultyMembers.length})</span>
                    </h4>
                  </div>

                  {filteredFacultyMembers.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/60 rounded-xl border border-slate-800">
                      No faculty coordinators found matching &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {filteredFacultyMembers.map((member, idx) => (
                        <MemberCard
                          key={`faculty-${member.id || idx}-${idx}`}
                          member={member}
                          onOpenDetails={handleOpenMember}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'chairs' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h4 className="text-base font-black text-white flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F7A81B]" />
                      <span>Chair Members ({filteredChairs.length})</span>
                    </h4>
                  </div>

                  {filteredChairs.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/60 rounded-xl border border-slate-800">
                      No chair members found matching &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {filteredChairs.map((member, idx) => (
                        <MemberCard
                          key={`chair-${member.id || idx}-${idx}`}
                          member={member}
                          onOpenDetails={handleOpenMember}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {(activeTab === 'all' || activeTab === 'board') && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h4 className="text-base font-black text-white flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F7A81B]" />
                      <span>Official Board Members ({filteredBoardMembers.length})</span>
                    </h4>
                  </div>

                  {filteredBoardMembers.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/60 rounded-xl border border-slate-800">
                      No board members found matching &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {filteredBoardMembers.map((member, idx) => (
                        <MemberCard
                          key={`board-${member.id || idx}-${idx}`}
                          member={member}
                          onOpenDetails={handleOpenMember}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {(activeTab === 'all' || activeTab === 'general') && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h4 className="text-base font-black text-white flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
                      <span>General Board Members ({filteredGeneralBoardMembers.length})</span>
                    </h4>
                  </div>

                  {filteredGeneralBoardMembers.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/60 rounded-xl border border-slate-800">
                      No general board members found matching &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {filteredGeneralBoardMembers.map((member, idx) => (
                        <MemberCard
                          key={`general-${member.id || idx}-${idx}`}
                          member={member}
                          isGeneralBoard={true}
                          onOpenDetails={handleOpenMember}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#080C14] flex items-center justify-between text-xs text-slate-400">
              <span>Rotaract Club of SNS College of Technology • Rotaract District 3206</span>
              <button
                onClick={() => setShowAllModal(false)}
                className="font-bold text-[#F7A81B] hover:underline cursor-pointer"
              >
                Close Roster
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Member Profile Pop-up Modal (Positioned near selected member) */}
      <MemberDetailModal
        member={selectedMemberData?.member ?? null}
        anchorRect={selectedMemberData?.anchorRect ?? null}
        onClose={() => setSelectedMemberData(null)}
      />
    </section>
  );
}
