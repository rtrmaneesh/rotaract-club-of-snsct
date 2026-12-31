import AvenuesSection from '../components/AvenuesSection';
import BulletinSection from '../components/BulletinSection';
import GallerySection from '../components/GallerySection';
import { Layers, BookOpen, Image as ImageIcon, Sparkles } from 'lucide-react';
import { AvenueType } from '../types';

interface AssetsViewProps {
  onOpenJoin: () => void;
  onSelectAvenueEvents?: (avenue: AvenueType) => void;
}

export default function AssetsView({ onOpenJoin, onSelectAvenueEvents }: AssetsViewProps) {
  return (
    <div className="w-full">
      {/* View Banner Header */}
      <div className="bg-slate-900 text-white py-12 sm:py-16 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#F7A81B] bg-slate-800 border border-slate-700 px-3 py-1 rounded-full flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Our Assets • Core Pillars &amp; Archives</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Tenure 2026–2027
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl">
            Avenues of Service &amp; Media Archives
          </h1>
          
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl font-normal leading-relaxed">
            Explore the core pillars driving our humanitarian impact, alongside official monthly editions of &ldquo;The Orca Ripple&rdquo; club bulletins and collegiate memory archives.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <Sparkles className="w-4 h-4 text-[#F7A81B]" />
              <span>4 Service Avenues</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <BookOpen className="w-4 h-4 text-[#F7A81B]" />
              <span>Monthly Official Bulletins</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <ImageIcon className="w-4 h-4 text-[#F7A81B]" />
              <span>Collegiate Photo Wall</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Avenues of Service */}
      <AvenuesSection onSelectAvenueEvents={onSelectAvenueEvents} />

      {/* Official Bulletin & Magazine */}
      <BulletinSection />

      {/* Photo Wall & Memories */}
      <GallerySection />
    </div>
  );
}
