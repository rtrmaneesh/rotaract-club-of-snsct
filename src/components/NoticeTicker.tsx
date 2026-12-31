import { useState } from 'react';
import { ANNOUNCEMENTS } from '../data/clubData';
import { Megaphone, ChevronRight, X } from 'lucide-react';

export default function NoticeTicker({ onOpenJoin }: { onOpenJoin: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  const current = ANNOUNCEMENTS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  return (
    <aside id="notice-ticker" aria-label="Campus Notice Banner" className="bg-[#002244] text-white text-xs border-b border-blue-900/60 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 w-full sm:w-auto overflow-hidden">
          <span className="inline-flex items-center gap-1.5 bg-[#E59819] text-[#002244] font-semibold uppercase text-[11px] px-2 py-0.5 rounded tracking-wide shrink-0">
            <Megaphone className="w-3 h-3" />
            {current.tag}
          </span>
          <p className="truncate text-slate-200 text-xs font-normal">
            {current.text}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto text-slate-300 text-[11px]">
          <button
            id="notice-next-btn"
            onClick={handleNext}
            className="hover:text-white inline-flex items-center gap-0.5 cursor-pointer underline decoration-slate-500 underline-offset-2"
          >
            Next Notice ({currentIndex + 1}/{ANNOUNCEMENTS.length})
            <ChevronRight className="w-3 h-3" />
          </button>
          
          <button
            id="notice-join-shortcut"
            onClick={onOpenJoin}
            className="text-[#F7A81B] font-medium hover:underline cursor-pointer ml-1"
          >
            Join Club →
          </button>

          <button
            id="notice-dismiss-btn"
            onClick={() => setIsDismissed(true)}
            aria-label="Dismiss notice"
            className="text-slate-400 hover:text-white p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
