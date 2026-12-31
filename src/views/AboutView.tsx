import { Pencil } from 'lucide-react';
import PresidentMessage from '../components/PresidentMessage';
import { useClubData } from '../context/ClubDataContext';

interface AboutViewProps {
  onOpenJoin: () => void;
}

export default function AboutView({ onOpenJoin }: AboutViewProps) {
  const { clubInfo, siteContent, isEditorUnlocked, openManager } = useClubData();
  const about = siteContent.about;

  return (
    <div className="w-full">
      {/* Editorial Page Header */}
      <div className="bg-white border-b border-slate-200 relative">
        {isEditorUnlocked && (
          <button
            type="button"
            onClick={() => openManager('about')}
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-[#002855] text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-[#001d3d] cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#F7A81B]" />
            <span>Edit About Page</span>
          </button>
        )}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            {about.headerEyebrow}
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 max-w-3xl leading-[1.1]">
            {about.headerTitle}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            {about.headerSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
            <div id="about-charter-badge">
              Club ID: <strong className="text-slate-950 font-mono-code font-semibold">{clubInfo.charterNo}</strong>
            </div>
            <div id="about-sponsor-badge">
              Parented by <strong className="text-slate-950 font-semibold">{clubInfo.sponsoredBy}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Exact About Us Content, 5 Focus Areas, Our Journey & ORCA Theme */}
      <PresidentMessage onOpenJoin={onOpenJoin} />
    </div>
  );
}
