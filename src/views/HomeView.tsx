import HeroSection from '../components/HeroSection';
import { ArrowRight } from 'lucide-react';
import { NavView } from '../components/Header';

interface HomeViewProps {
  onOpenJoin: () => void;
  onNavigate: (view: NavView, avenue?: string) => void;
}

const DIRECTORY_ITEMS: {
  index: string;
  title: string;
  description: string;
  view: NavView;
}[] = [
  {
    index: '01',
    title: 'About Us',
    description: 'Our founding in 2023, five core focus areas, and the ORCA theme.',
    view: 'about',
  },
  {
    index: '02',
    title: 'Leadership Team',
    description: 'Executive council, faculty coordinators, avenue directors, and chairs.',
    view: 'team',
  },
  {
    index: '03',
    title: 'Projects & Events',
    description: 'Initiatives across Community, Club, Professional, International, and District service.',
    view: 'portfolio',
  },
  {
    index: '04',
    title: 'Scrap Books',
    description: 'Annual club dossiers and past tenure archives in a fullscreen reader.',
    view: 'scrapbooks',
  },
];

export default function HomeView({ onOpenJoin, onNavigate }: HomeViewProps) {
  return (
    <div className="w-full">
      {/* 1. Concise Editorial Hero, Key Facts & Next Event Strip */}
      <HeroSection
        onOpenJoin={onOpenJoin}
        onExploreProjects={() => onNavigate('portfolio')}
      />

      {/* 2. Simple 4-Section Quick Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
            Explore
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Everything you need, organized simply.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-slate-200 divide-y md:divide-y-0 md:gap-x-8">
          {DIRECTORY_ITEMS.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className="group text-left py-7 md:py-8 md:border-b border-slate-200 flex flex-col justify-between gap-6 cursor-pointer focus:outline-hidden"
            >
              <div className="space-y-2.5">
                <span className="font-mono-code text-xs text-slate-400">
                  {item.index}
                </span>
                <h3 className="text-lg font-bold text-slate-950 group-hover:text-[#002855] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#002855]">
                <span>Open</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Quiet Membership Call to Action */}
      <section className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Be part of our community.
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Membership is open to all students of SNS College of Technology.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenJoin}
              className="bg-[#002855] hover:bg-[#001d3d] text-white font-medium text-sm px-6 py-3 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Apply for Membership</span>
              <ArrowRight className="w-4 h-4 text-[#F7A81B]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('help')}
              className="border border-slate-300 hover:border-slate-400 text-slate-800 font-medium text-sm px-5 py-3 rounded-md transition-colors cursor-pointer"
            >
              Help &amp; Blood Helpline
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
