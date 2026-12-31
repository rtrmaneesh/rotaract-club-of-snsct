import { useState } from 'react';
import EventsSection from '../components/EventsSection';
import EventModal from '../components/EventModal';
import { EventItem } from '../types';
import { FolderGit2, Award, Users, Droplets, ArrowUpRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

interface ProjectsViewProps {
  onOpenJoin: () => void;
}

export default function ProjectsView({ onOpenJoin }: ProjectsViewProps) {
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const impactMetrics = [
    { label: 'Completed Drives', value: '45+', icon: Award, desc: 'Humanitarian & collegiate projects executed' },
    { label: 'Units Donated', value: '1,400+', icon: Droplets, desc: 'Lifesaving blood donated across Coimbatore' },
    { label: 'Volunteer Hours', value: '3,200+', icon: Users, desc: 'Dedicated community service logged' },
    { label: 'Beneficiaries', value: '8,500+', icon: HeartHandshake, desc: 'Students, youth, and local citizens impacted' },
  ];

  return (
    <div className="w-full">
      {/* View Banner Header */}
      <div className="bg-slate-900 text-white py-12 sm:py-16 border-b border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#F7A81B] bg-slate-800 border border-slate-700 px-3 py-1 rounded-full flex items-center gap-1.5">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Our Projects • Service Calendar</span>
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Rotaract District 3206
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl">
            Action Beyond Words. Real Impact in Society.
          </h1>
          
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl font-normal leading-relaxed">
            From regional mega blood donation drives to skill bootcamps, green sustainability plantations, and global twinning, explore our full catalog of service projects.
          </p>

          {/* Impact Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {impactMetrics.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={`proj-stat-${stat.label}-${idx}`}
                  className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl backdrop-blur-xs"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-[#F7A81B]" />
                    <span className="text-xl sm:text-2xl font-black text-white">{stat.value}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-300">{stat.label}</div>
                  <div className="text-[11px] text-slate-400 font-normal mt-0.5 line-clamp-1">{stat.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Events & Flagship Projects Directory */}
      <EventsSection onSelectEvent={setSelectedEvent} />

      {/* Project Submission / Volunteer CTA */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-black text-slate-950">
                Have an Idea for a Community Service Project?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-normal mt-1 max-w-xl">
                Every member has the power to author a new initiative, rally student volunteers, and receive club sponsorship.
              </p>
            </div>

            <button
              onClick={onOpenJoin}
              className="bg-[#002855] hover:bg-[#001d3d] text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors shadow-2xs inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Join as Volunteer</span>
              <ArrowUpRight className="w-4 h-4 text-[#F7A81B]" />
            </button>
          </div>
        </div>
      </section>

      {/* Event Detail & Registration Modal */}
      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
