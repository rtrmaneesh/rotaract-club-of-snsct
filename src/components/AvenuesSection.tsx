import { useState } from 'react';
import { useClubData } from '../context/ClubDataContext';
import { AvenueType } from '../types';
import ImageWithFallback from './ImageWithFallback';
import { Heart, Users, Briefcase, Globe, Target, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AvenuesSectionProps {
  onSelectAvenueEvents?: (avenue: AvenueType) => void;
  onNavigateToPortfolio?: (avenueId?: string) => void;
}

export default function AvenuesSection({ onSelectAvenueEvents, onNavigateToPortfolio }: AvenuesSectionProps) {
  const { avenues } = useClubData();
  const [selectedAvenueId, setSelectedAvenueId] = useState<AvenueType>('Community Service');

  const avenueIcons: Record<string, any> = {
    'Community Service': Heart,
    'Club Service': Users,
    'Professional Service': Briefcase,
    'Professional Development': Briefcase,
    'International Service': Globe,
    'DPP': Target,
    'Public Relations': Users,
    'Editorial': Users,
  };

  const selectedAvenue = avenues.find((a) => a.id === selectedAvenueId) || avenues[0];
  const IconComponent = avenueIcons[selectedAvenue.id] || Heart;

  return (
    <section id="avenues" className="py-10 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold text-[#002855] uppercase tracking-widest mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#002855]"></span>
            <span>Rotaract Core Pillars</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            The 5 Avenues of Service &amp; DPP
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 font-medium">
            Every project in RCSNSCT is ideated, funded, and executed under our official avenues. 
            Members choose which avenues to lead and volunteer for based on their personal passion.
          </p>
        </div>

        {/* 5 Avenue Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mb-8">
          {avenues.map((ave, aIdx) => {
            const isSelected = ave.id === selectedAvenueId;
            const Icon = avenueIcons[ave.id] || Heart;
            return (
              <button
                key={`ave-tab-${ave.id}-${aIdx}`}
                id={`ave-tab-${ave.id.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedAvenueId(ave.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#002855] text-white border-[#002855] shadow-md scale-[1.02]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-100/80 shadow-2xs'
                }`}
              >
                <div className={`p-2.5 rounded-xl self-start ${
                  isSelected ? 'bg-white/15 text-[#F7A81B]' : 'bg-white text-[#002855] border border-slate-200'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-xs sm:text-sm leading-snug line-clamp-1">{ave.title}</div>
                  <div className={`text-[11px] mt-0.5 font-medium ${
                    isSelected ? 'text-blue-100' : 'text-slate-500'
                  }`}>
                    {ave.statNumber} {ave.statLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Avenue Display Panel */}
        <div className="bg-slate-50 rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
          
          <div className="p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Avenue Overview & Director Note */}
            <div className="lg:col-span-5 space-y-6">
              
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002855] bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                  <IconComponent className="w-3.5 h-3.5 text-[#002855]" />
                  <span>Avenue Focus</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-950 mt-3 tracking-tight">
                  {selectedAvenue.title}
                </h3>
                <p className="text-sm font-semibold text-slate-600 italic mt-1">
                  &ldquo;{selectedAvenue.tagline}&rdquo;
                </p>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed font-normal">
                  {selectedAvenue.description}
                </p>
              </div>

              {/* Leadership Cards: Director & Chairperson */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Director Card */}
                <div className="bg-white rounded-2xl p-3.5 border border-slate-200 flex items-center gap-3 shadow-2xs">
                  <div className="w-13 h-13 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                    <ImageWithFallback
                      src={selectedAvenue.directorPhoto}
                      fallbackSrc={selectedAvenue.directorFallbackPhoto || "/assets/team/club-director.jpg"}
                      alt={selectedAvenue.directorName}
                      avatarInitials={selectedAvenue.directorName.split(' ').map(n => n[0]).join('')}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-sky-800 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-100">
                      Avenue Director
                    </span>
                    <h4 className="font-extrabold text-xs sm:text-sm text-slate-950 mt-0.5 leading-tight">{selectedAvenue.directorName}</h4>
                    <p className="text-[11px] text-[#002855] font-semibold line-clamp-1">{selectedAvenue.directorRole}</p>
                  </div>
                </div>

                {/* Chairperson Card */}
                {selectedAvenue.chairName && (
                  <div className="bg-amber-50/40 rounded-2xl p-3.5 border border-amber-200 flex items-center gap-3 shadow-2xs">
                    <div className="w-13 h-13 rounded-xl overflow-hidden bg-amber-100 shrink-0 border border-amber-300">
                      <ImageWithFallback
                        src={selectedAvenue.chairPhoto}
                        fallbackSrc={selectedAvenue.chairFallbackPhoto || "/assets/team/club-chair.jpg"}
                        alt={selectedAvenue.chairName}
                        avatarInitials={selectedAvenue.chairName.split(' ').map(n => n[0]).join('')}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider font-extrabold text-amber-900 bg-amber-100/90 px-1.5 py-0.5 rounded border border-amber-300">
                        Chairperson
                      </span>
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-950 mt-0.5 leading-tight">{selectedAvenue.chairName}</h4>
                      <p className="text-[11px] text-amber-800 font-semibold line-clamp-1">{selectedAvenue.chairRole || `${selectedAvenue.title} Chair`}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Stat callout */}
              <div className="flex items-center gap-3.5 p-4 bg-[#002855] text-white rounded-2xl shadow-2xs">
                <div className="text-2xl font-black text-[#F7A81B]">{selectedAvenue.statNumber}</div>
                <div className="text-xs text-blue-100 font-medium leading-tight">
                  {selectedAvenue.statLabel} across campus &amp; community wards.
                </div>
              </div>

            </div>

            {/* Right: Key Flagship Projects in this Avenue */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Signature Initiatives &amp; Impact
                </h4>
                {onNavigateToPortfolio && (
                  <button
                    onClick={() => onNavigateToPortfolio(selectedAvenue.id)}
                    className="text-xs font-bold text-[#002855] hover:underline inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View full {selectedAvenue.title} projects</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#002855]" />
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {selectedAvenue.keyProjects.map((project, idx) => (
                  <div
                    key={`ave-proj-${selectedAvenue.id}-${idx}-${project.name}`}
                    className="p-4 rounded-2xl bg-white hover:border-slate-300 border border-slate-200 transition-colors shadow-2xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <h5 className="font-extrabold text-sm text-slate-950">{project.name}</h5>
                      </div>
                      <span className="text-[11px] font-bold text-[#002855] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 whitespace-nowrap">
                        {project.impact}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-2 pl-6 leading-relaxed font-normal">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-2xl text-xs text-slate-800 flex items-center justify-between font-medium">
                <span>Have an initiative idea for {selectedAvenue.title}? Submit it to our Secretariat.</span>
                <a href="#contact" className="font-bold text-[#002855] underline ml-2 shrink-0 hover:text-blue-900">Submit Pitch</a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
