import { useEffect } from 'react';
import { X, User, ArrowUpRight, Crown, Sparkles } from 'lucide-react';
import { BoardMember, GeneralBoardMember } from '../types';
import ImageWithFallback from './ImageWithFallback';

type AnyMember = BoardMember | GeneralBoardMember;

interface PhotoLightboxModalProps {
  member: AnyMember | null;
  onClose: () => void;
  onOpenProfile?: (member: AnyMember) => void;
}

export default function PhotoLightboxModal({ 
  member, 
  onClose,
  onOpenProfile 
}: PhotoLightboxModalProps) {
  // Close on Escape key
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

  if (!member) return null;

  const isPresident = member.role.toLowerCase() === 'president' || 
    ('highlightLevel' in member && member.highlightLevel === 'president');

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="photo-lightbox-modal"
        className="relative max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-white animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2.5 py-0.5 rounded-md">
              {member.category || 'Leader Photo'}
            </span>
            {isPresident && (
              <span className="inline-flex items-center gap-1 text-[10px] font-black text-amber-300 bg-amber-950/80 border border-amber-800/60 px-2 py-0.5 rounded-md">
                <Crown className="w-3 h-3 text-amber-400" />
                <span>President</span>
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            aria-label="Close photo preview"
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-Resolution Portrait Photo Display */}
        <div className="relative w-full aspect-4/5 max-h-[60vh] bg-slate-950 flex items-center justify-center overflow-hidden">
          <ImageWithFallback
            src={member.photoUrl}
            fallbackSrc="/assets/team/president.jpg"
            alt={member.name}
            avatarInitials={member.name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()}
            className="w-full h-full object-contain sm:object-cover object-top"
          />
        </div>

        {/* Caption & Quick Actions */}
        <div className="p-4 sm:p-5 bg-gradient-to-t from-slate-950 via-slate-900 to-slate-900 border-t border-slate-800 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-black text-white tracking-tight">
                {member.name}
              </h3>
              <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5 mt-0.5">
                <Sparkles className="w-3 h-3 text-[#F7A81B]" />
                <span>{member.role}</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {member.department} • Rotaract Club of SNSCT
              </div>
            </div>

            {onOpenProfile && (
              <button
                onClick={() => {
                  onClose();
                  onOpenProfile(member);
                }}
                className="shrink-0 inline-flex items-center gap-1.5 bg-[#002855] hover:bg-[#003875] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all border border-blue-400/30 shadow-md cursor-pointer"
              >
                <span>Full Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
