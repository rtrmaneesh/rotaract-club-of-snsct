import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Mail, 
  Linkedin, 
  Crown, 
  Briefcase, 
  Sparkles, 
  CheckCircle2, 
  Copy, 
  Check, 
  User, 
  Layers, 
  Share2,
  ExternalLink,
  ShieldCheck,
  Quote
} from 'lucide-react';
import { BoardMember, GeneralBoardMember } from '../types';
import ImageWithFallback from './ImageWithFallback';

type AnyMember = BoardMember | GeneralBoardMember;

export interface AnchorRect {
  top: number;
  left: number;
  width: number;
  height: number;
  bottom?: number;
  right?: number;
}

interface MemberDetailModalProps {
  member: AnyMember | null;
  anchorRect?: AnchorRect | null;
  onClose: () => void;
  onOpenPhoto?: (member: AnyMember) => void;
}

export default function MemberDetailModal({ 
  member, 
  onClose 
}: MemberDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'roles' | 'contact'>('profile');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (member) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [member, onClose]);

  // Reset tab state when member changes
  useEffect(() => {
    setActiveTab('profile');
    setCopiedEmail(false);
  }, [member?.id]);

  // Prevent background scrolling without jumping or shifting layout
  useEffect(() => {
    if (!member) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [member]);

  const handleCopyEmail = () => {
    if (member?.email) {
      navigator.clipboard.writeText(member.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  // Generate comprehensive duties based on role and avenue
  const getRoleDuties = () => {
    if (!member) return [];
    const roleLower = member.role.toLowerCase();

    if (roleLower.includes('past president') || roleLower.includes('ipp') || roleLower.includes('immediate past')) {
      return [
        'Providing strategic counsel and historical continuity for club governance',
        'Fostering alumni engagement and Rotaract District 3206 relations',
        'Supporting constitutional governance, compliance, and institutional milestones'
      ];
    }
    if (roleLower.includes('president')) {
      return [
        'Strategic Leadership & Presidential Vision for Club Governance',
        'Chairing Executive Council assemblies & General Body Assemblies',
        'Official Representation of the club at Rotaract District 3206 summits and conferences',
        'Direct oversight of all Avenue Directors and flagship projects'
      ];
    }
    if (roleLower.includes('admin') || (roleLower.includes('secretary') && !roleLower.includes('comm'))) {
      return [
        'Internal Club Administration, Membership Records & Secretarial Governance',
        'District 3206 Monthly Reporting (GML/MR) and compliance auditing',
        'Board Meeting Agendas, Minutes recording and institutional archiving',
        'Institutional liaison with SNS College of Technology faculty coordinator'
      ];
    }
    if (roleLower.includes('comm') || roleLower.includes('communication')) {
      return [
        'Inter-Club Communication & External Rotaract District Correspondence',
        'Official club circulars, meeting notices and bulletin distributions',
        'Public Relations & Media announcements for signature projects',
        'Liaison with sponsor Rotary Club and international twin clubs'
      ];
    }
    if (roleLower.includes('treasurer') || roleLower.includes('finance')) {
      return [
        'Club Financial Management, Dues Collection & Budget Approvals',
        'Semi-Annual and Annual Financial Statements and Audits',
        'Fund allocation and transparent tracking for Avenue flagship initiatives'
      ];
    }
    if (roleLower.includes('community')) {
      return [
        'Executing impactful Community Service outreaches across Coimbatore',
        'Organizing mega Blood Donation Camps, health clinics and education drives',
        'Community needs assessment and sustainable grassroots development'
      ];
    }
    if (roleLower.includes('club service') || roleLower.includes('sergeant')) {
      return [
        'Promoting fellowship, member engagement and club spirit',
        'Meeting protocol, venue setup, and logistical operations',
        'Organizing sports tournaments, cultural celebrations and team retreats'
      ];
    }
    if (roleLower.includes('professional') || roleLower.includes('development')) {
      return [
        'Curating career acceleration workshops, resume clinics and industry seminars',
        'Guest speaker sessions and technical masterclasses for students',
        'Corporate networking events and leadership development summits'
      ];
    }
    if (roleLower.includes('international')) {
      return [
        'Fostering global understanding through Letterhead Exchanges (LHE)',
        'Joint international service projects with twin clubs across the globe',
        'World Rotaract Week initiatives and cross-cultural exchange panels'
      ];
    }
    if (roleLower.includes('public relations') || roleLower.includes('pr') || roleLower.includes('media')) {
      return [
        'Brand management and social media storytelling across digital channels',
        'Designing visual promotional flyers, event teasers and media reels',
        'Local press coverage, campus announcements and digital publicity'
      ];
    }
    if (roleLower.includes('editorial') || roleLower.includes('editor')) {
      return [
        'Chief curation and publication of the ORCA bulletin & newsletters',
        'Compiling event scrapbooks, articles, member interviews and annual archives',
        'Documenting club milestones and publishing literary contributions'
      ];
    }
    return [
      `Active leadership and strategic execution under the ${member.category || 'Board of Directors'} avenue`,
      'Planning and coordination of chapter initiatives and member volunteering',
      'Contributing to District 3206 excellence benchmarks and student empowerment'
    ];
  };

  if (!mounted) return null;

  const isPresident = member 
    ? (member.role.toLowerCase() === 'president' || ('highlightLevel' in member && member.highlightLevel === 'president'))
    : false;
  const isSecAdmin = member ? member.role.toLowerCase().includes('admin') : false;
  const isSecComm = member ? member.role.toLowerCase().includes('comm') : false;
  const isTop3 = isPresident || isSecAdmin || isSecComm;

  const duties = getRoleDuties();

  return createPortal(
    <AnimatePresence>
      {member && (
        <div 
          id="member-modal-portal"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3.5 sm:p-6 overflow-y-auto"
          aria-labelledby="member-modal-name"
          role="dialog"
          aria-modal="true"
        >
          {/* Full-Screen Semi-Transparent Overlay with Subtle Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Centered Modal Container: ORCA-Inspired Deep Charcoal Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            id="member-profile-modal"
            className="relative w-full max-w-lg bg-[#0B0F19] text-white rounded-2xl sm:rounded-3xl border border-slate-800/80 shadow-2xl shadow-cyan-950/20 overflow-hidden flex flex-col max-h-[90vh] z-10 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Identity Banner */}
            <div className="relative bg-gradient-to-br from-[#002855] via-[#001f42] to-[#0a0f1d] text-white p-4 sm:p-5 pb-4 shrink-0 border-b border-slate-800">
              {/* Subtle Ocean Light Glow Effect */}
              <div 
                className="absolute top-0 right-0 w-64 h-32 bg-sky-500/10 blur-2xl pointer-events-none" 
                aria-hidden="true" 
              />

              {/* Top Row: Category Tag & Close Button */}
              <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-black uppercase text-sky-200 bg-sky-950/80 border border-sky-500/30 px-2.5 py-0.5 rounded-full tracking-wider">
                    {member.category || 'Board Member'}
                  </span>
                  {isTop3 && (
                    <span className="text-[10px] font-black uppercase text-slate-950 bg-[#F7A81B] px-2.5 py-0.5 rounded-full tracking-wide">
                      Executive Council
                    </span>
                  )}
                </div>

                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-all cursor-pointer border border-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Member Main Identity: Photo & Name Block */}
              <div className="flex items-center gap-4 relative z-10">
                <div className="relative shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-900 p-0.5 border-2 border-sky-400/40 shadow-lg shadow-black/40">
                    <ImageWithFallback
                      src={member.photoUrl}
                      fallbackSrc="/assets/team/president.jpg"
                      alt={member.name}
                      avatarInitials={member.name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()}
                      className="w-full h-full object-cover object-top rounded-xl"
                    />
                  </div>
                  {isPresident && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#F7A81B] text-slate-950 flex items-center justify-center shadow-md font-bold border-2 border-[#0B0F19]">
                      <Crown className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <h3 
                    id="member-modal-name"
                    className="text-lg sm:text-xl font-black text-white tracking-tight leading-tight truncate"
                  >
                    {member.name}
                  </h3>

                  <div className="text-xs sm:text-sm font-bold text-[#F7A81B] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#F7A81B]" />
                    <span className="truncate">{member.role}</span>
                  </div>

                  <div className="text-xs text-slate-300 flex items-center gap-2 flex-wrap font-medium">
                    {member.department && (
                      <span className="flex items-center gap-1 text-slate-300 truncate max-w-[200px]">
                        <Briefcase className="w-3 h-3 text-sky-400 shrink-0" />
                        <span className="truncate">{member.department}</span>
                      </span>
                    )}
                    <span className="text-slate-500">•</span>
                    <span className="font-mono text-sky-300 text-[11px] font-semibold">2026–27</span>
                  </div>
                </div>
              </div>

              {/* Segmented Navigation Tabs */}
              <div className="flex items-center gap-1 mt-4 bg-black/40 p-1 rounded-xl border border-white/10 relative z-10">
                <button
                  id="modal-tab-profile"
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'profile'
                      ? 'bg-sky-500 text-slate-950 shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Profile</span>
                </button>

                <button
                  id="modal-tab-roles"
                  type="button"
                  onClick={() => setActiveTab('roles')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'roles'
                      ? 'bg-sky-500 text-slate-950 shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Responsibilities</span>
                </button>

                <button
                  id="modal-tab-contact"
                  type="button"
                  onClick={() => setActiveTab('contact')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'contact'
                      ? 'bg-sky-500 text-slate-950 shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Connect</span>
                </button>
              </div>
            </div>

            {/* Scrollable Content Body with Clean Dark Styling */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 flex-1 text-slate-200 text-xs sm:text-sm">
              
              {/* TAB 1: BIO & PROFILE */}
              {activeTab === 'profile' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  
                  {/* Leader Bio Statement */}
                  <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 p-4 sm:p-4.5 rounded-2xl border border-slate-800/90 shadow-xs relative overflow-hidden group">
                    <div className="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b border-slate-800/70">
                      <div className="flex items-center gap-1.5 text-sky-400">
                        <Quote className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                          Leadership Statement
                        </span>
                      </div>
                      <span className="text-sky-300 font-semibold text-[10px] sm:text-[11px] bg-sky-950/80 px-2.5 py-0.5 rounded-md border border-sky-800/50 shrink-0">
                        RI Dist 3206
                      </span>
                    </div>
                    
                    <div className="relative pl-3.5 border-l-2 border-sky-500/60 my-1">
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed sm:leading-relaxed font-normal italic break-words text-left">
                        &ldquo;{member.bio ? member.bio : `Dedicated leader serving as ${member.role} for the Rotaract Club of SNS College of Technology during the 2026–2027 presidential tenure.`}&rdquo;
                      </p>
                    </div>
                  </div>

                  {/* Badges / Recognitions */}
                  {member.badges && member.badges.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Distinctions &amp; Recognitions
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {member.badges.map((badge, idx) => (
                          <span 
                            key={`badge-${member.id}-${idx}-${badge}`} 
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200 bg-sky-950/60 border border-sky-700/50 px-2.5 py-1 rounded-lg"
                          >
                            <Sparkles className="w-3 h-3 text-[#F7A81B]" />
                            <span>{badge}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Institution Context */}
                  <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-white">Rotaract Club of SNSCT</div>
                      <div className="text-slate-400 text-[11px]">Autonomous Institution • RI Dist 3206</div>
                    </div>
                    <div className="font-mono font-bold text-sky-300 bg-slate-800/80 px-2 py-1 rounded-lg border border-slate-700 text-xs">
                      2026–27
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ROLES & RESPONSIBILITIES */}
              {activeTab === 'roles' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  
                  <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      Key Projects &amp; Responsibilities
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                      {duties.map((duty, idx) => (
                        <li key={`duty-${member.id}-${idx}`} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{duty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Avenue
                      </span>
                      <span className="font-extrabold text-white text-xs truncate block">
                        {member.category || 'Executive Board'}
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Designation
                      </span>
                      <span className="font-extrabold text-sky-300 text-xs truncate block">
                        {member.role}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: CONTACT & CONNECT */}
              {activeTab === 'contact' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  
                  {/* Email Block */}
                  {member.email ? (
                    <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                        Official Email
                      </div>
                      <div className="flex items-center justify-between gap-2 bg-[#0B0F19] p-2.5 rounded-xl border border-slate-800">
                        <div className="flex items-center gap-2 min-w-0">
                          <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                          <span className="text-xs font-semibold text-slate-200 truncate">
                            {member.email}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={handleCopyEmail}
                            className="p-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors inline-flex items-center gap-1 cursor-pointer border border-slate-700"
                            title="Copy Email"
                          >
                            {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                          </button>
                          <a
                            href={`mailto:${member.email}`}
                            className="p-1.5 px-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors inline-flex items-center gap-1"
                          >
                            <span>Mail</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300">
                      Official correspondence routed via <strong className="text-white">rotaractclubofsnsct@gmail.com</strong>.
                    </div>
                  )}

                  {/* Social Channels */}
                  {member.linkedin ? (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Professional Profile
                      </div>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 hover:bg-[#0077b5] hover:text-white border border-slate-800 text-slate-200 text-xs font-bold transition-colors group"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Linkedin className="w-4 h-4 text-[#0077b5] group-hover:text-white shrink-0" />
                          <span className="truncate">LinkedIn Profile</span>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0" />
                      </a>
                    </div>
                  ) : null}

                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-3.5 sm:p-4 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between shrink-0">
              <span className="text-[11px] text-slate-400 font-medium font-mono">
                Tenure 2026–27
              </span>
              <button
                onClick={onClose}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Close
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
