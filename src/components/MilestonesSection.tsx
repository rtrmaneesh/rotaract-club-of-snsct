import { useState } from 'react';
import { CLUB_HISTORY } from '../data/clubData';
import { Award, Trophy, CheckCircle2 } from 'lucide-react';

export default function MilestonesSection() {
  const [selectedYear, setSelectedYear] = useState<string>(CLUB_HISTORY[0].year);

  const currentRecord = CLUB_HISTORY.find((r) => r.year === selectedYear) || CLUB_HISTORY[0];

  return (
    <section id="history" className="py-14 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="text-xs font-bold text-[#002855] uppercase tracking-widest mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#002855]"></span>
            <span>Year-wise Archives &amp; Legacy</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Tenure Milestones &amp; District Honors
          </h2>
          <p className="text-sm text-slate-600 mt-1 font-medium">
            Explore every student tenure since our charter in October 2022 under Rotaract District 3206.
          </p>
        </div>

        {/* Year Selectors */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {CLUB_HISTORY.map((rec, idx) => {
            const isSelected = rec.year === selectedYear;
            return (
              <button
                key={`milestone-year-${rec.year}-${idx}`}
                id={`tenure-btn-${rec.year.replace(/[^a-zA-Z0-9]/g, '-')}`}
                onClick={() => setSelectedYear(rec.year)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border shadow-2xs ${
                  isSelected
                    ? 'bg-[#002855] text-white border-[#002855]'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <span>Tenure {rec.year}</span>
                {rec.year === '2026–2027' && (
                  <span className="text-[10px] bg-[#F7A81B] text-slate-950 px-2 py-0.5 rounded-full font-black">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Tenure Card */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
          
          {/* Top Bar of Selected Tenure */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 gap-4">
            <div>
              <span className="text-[11px] uppercase font-bold text-[#002855] tracking-widest">
                Tenure Theme
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-950 mt-1">
                &ldquo;{currentRecord.theme}&rdquo;
              </h3>
              <p className="text-xs text-slate-600 mt-1 font-semibold">
                Motto: <span className="italic text-slate-900">&ldquo;{currentRecord.motto}&rdquo;</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-bold">President</span>
                <span className="font-extrabold text-slate-950">{currentRecord.president}</span>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Secretary</span>
                <span className="font-extrabold text-slate-950">{currentRecord.secretary}</span>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-b border-slate-200">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <div className="text-2xl font-black text-[#002855]">{currentRecord.totalEvents}</div>
              <div className="text-xs text-slate-600 font-semibold mt-0.5">Official Projects Executed</div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs">
              <div className="text-2xl font-black text-[#002855]">{currentRecord.activeMembers}</div>
              <div className="text-xs text-slate-600 font-semibold mt-0.5">Inducted Student Members</div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs col-span-2 sm:col-span-1">
              <div className="text-2xl font-black text-[#002855]">
                {currentRecord.bloodUnitsCollected ? `${currentRecord.bloodUnitsCollected}+` : 'N/A'}
              </div>
              <div className="text-xs text-slate-600 font-semibold mt-0.5">Blood Units Donated</div>
            </div>
          </div>

          {/* Bottom Columns: Awards & Key Milestone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            
            {/* Awards */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#002855] uppercase tracking-widest flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-[#F7A81B]" />
                <span>District Recognitions &amp; Citations</span>
              </h4>
              <ul className="space-y-2">
                {currentRecord.districtAwards.map((award, i) => (
                  <li key={`award-${currentRecord.year}-${i}`} className="text-xs font-semibold text-slate-800 flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                    <Award className="w-4 h-4 text-[#002855] shrink-0 mt-0.5" />
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Notable Initiative */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#002855] uppercase tracking-widest flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Tenure Landmark Accomplishment</span>
              </h4>
              <div className="p-4 bg-white rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed font-normal shadow-2xs">
                {currentRecord.notableInitiative}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
