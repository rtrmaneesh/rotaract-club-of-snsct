import { useState, useMemo } from 'react';
import { useClubData } from '../context/ClubDataContext';
import { EventItem } from '../types';
import ImageWithFallback from './ImageWithFallback';
import EventCountdownTimer from './EventCountdownTimer';
import UpcomingEventBanner from './UpcomingEventBanner';
import UploadUpcomingEventModal from './UploadUpcomingEventModal';
import { isEventTimerActive } from '../utils/dateTimer';
import { 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Filter, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Flame,
  Plus,
  Lock
} from 'lucide-react';

interface EventsSectionProps {
  onSelectEvent: (event: EventItem) => void;
}

export default function EventsSection({ onSelectEvent }: EventsSectionProps) {
  const { events } = useClubData();
  const [filter, setFilter] = useState<string>('all');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);

  const upcomingEvents = useMemo(() => {
    return (events || []).filter((e) => e.isUpcoming && isEventTimerActive(e.date, e.time, 24));
  }, [events]);

  const filteredEvents = (events || []).filter((evt) => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') {
      return evt.isUpcoming && isEventTimerActive(evt.date, evt.time, 24);
    }
    if (filter === 'completed') {
      return !evt.isUpcoming || !isEventTimerActive(evt.date, evt.time, 24);
    }
    if (filter === 'Professional Service') {
      return evt.avenue === 'Professional Service' || evt.avenue === 'Professional Development';
    }
    return evt.avenue === filter;
  });

  const filterOptions = [
    { label: 'All Activities', value: 'all', count: (events || []).length },
    { label: `🗓️ Upcoming (${upcomingEvents.length})`, value: 'upcoming', count: upcomingEvents.length },
    { label: '✅ Concluded / Past', value: 'completed', count: (events || []).filter(e => !e.isUpcoming || !isEventTimerActive(e.date, e.time, 24)).length },
    { label: 'Community Service', value: 'Community Service' },
    { label: 'Club Service', value: 'Club Service' },
    { label: 'Professional Service', value: 'Professional Service' },
    { label: 'International Service', value: 'International Service' },
    { label: 'DPP', value: 'DPP' },
  ];

  return (
    <section id="events" className="py-10 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Featured Upcoming Events Showcase with Live Countdown Banner */}
        <UpcomingEventBanner
          upcomingEvents={upcomingEvents}
          onSelectEvent={onSelectEvent}
        />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold text-[#002855] uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#002855]"></span>
              <span>Calendar &amp; Action Log</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Events, Drives &amp; Flagship Projects
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl font-medium">
              From landmark blood donation drives to alumni placement bootcamps, eye screening camps, and annual sports leagues, 
              explore our calendar of student-led community actions and flagship drives.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setIsUploadModalOpen(true)}
              className="inline-flex items-center gap-1.5 bg-[#F7A81B] hover:bg-amber-400 text-[#002855] px-4 py-2 rounded-xl text-xs font-black transition-all shadow-xs cursor-pointer"
              title="Rotaract Members Only — Upload & Update Event Timers (Passcode Required)"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Members Only</span>
            </button>

            <div className="text-xs text-[#002855] font-semibold bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-2xs">
              {filteredEvents.length} activities
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase mr-1 shrink-0">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <span>Filter:</span>
          </div>
          {filterOptions.map((opt, idx) => (
            <button
              key={`filter-opt-${opt.value}-${idx}`}
              id={`filter-btn-${opt.value.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setFilter(opt.value)}
              className={`text-xs font-bold px-4 py-2 rounded-full whitespace-nowrap transition-all cursor-pointer ${
                filter === opt.value
                  ? 'bg-[#002855] text-white shadow-2xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-2xs'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((evt, idx) => {
            const hasActiveTimer = isEventTimerActive(evt.date, evt.time, 24);
            return (
              <article
                key={`events-section-${evt.id || idx}-${idx}`}
                id={`event-card-${evt.id}`}
                className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all flex flex-col overflow-hidden group shadow-2xs"
              >
                {/* Poster / Photo Header */}
                <div 
                  onClick={() => onSelectEvent(evt)}
                  className="relative h-52 sm:h-56 overflow-hidden bg-[#001833] flex items-center justify-center cursor-pointer group/poster"
                  title="Click to view event details and full poster"
                >
                  <ImageWithFallback
                    src={evt.posterUrl}
                    alt={evt.title}
                    className="w-full h-full object-contain p-1 group-hover/poster:scale-104 transition-transform duration-500"
                  />
                  
                  {/* Status Badges on Image */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md shadow-xs tracking-wider flex items-center gap-1 ${
                      evt.isUpcoming && hasActiveTimer
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900/90 text-slate-200'
                    }`}>
                      {evt.isUpcoming && hasActiveTimer && <Flame className="w-3 h-3 text-amber-300 animate-pulse" />}
                      <span>{evt.isUpcoming && hasActiveTimer ? 'Upcoming' : 'Concluded'}</span>
                    </span>

                    {evt.isFlagship && (
                      <span className="text-[10px] font-extrabold uppercase bg-[#F7A81B] text-slate-950 px-2.5 py-0.5 rounded-md shadow-xs">
                        Flagship
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5 rounded-lg border border-slate-700/50 shadow-xs">
                    {evt.avenue}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    
                    {/* Meta info & Live Timer Header */}
                    <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#002855]" />
                        <span>{evt.date}</span>
                      </div>
                      {evt.isUpcoming && (
                        <span className="text-[11px] text-slate-400 font-mono">
                          {evt.time}
                        </span>
                      )}
                    </div>

                    <h3 className="font-extrabold text-base sm:text-lg text-slate-950 leading-snug group-hover:text-[#002855] transition-colors">
                      {evt.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                      {evt.shortDescription}
                    </p>

                    {/* Live Countdown Timer on Card for Upcoming Events (Removed after 24h) */}
                    {evt.isUpcoming && hasActiveTimer && (
                      <div className="pt-2 pb-1 bg-slate-50 border border-slate-100 rounded-xl p-2.5 flex items-center justify-between">
                        <div className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#002855]" />
                          <span>Starts in:</span>
                        </div>
                        <EventCountdownTimer date={evt.date} time={evt.time} variant="card" />
                      </div>
                    )}
                  </div>

                  {/* Venue & Action */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    {evt.venue && (
                      <div className="flex items-start gap-1.5 text-xs text-slate-500 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{evt.venue}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-bold text-slate-700">
                        {evt.isUpcoming && hasActiveTimer
                          ? 'Official Upcoming Event'
                          : 'Concluded & Documented'}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          id={`btn-view-${evt.id}`}
                          onClick={() => onSelectEvent(evt)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#002855] hover:text-[#F7A81B] transition-colors cursor-pointer group/btn"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Upload Upcoming Event Modal */}
      <UploadUpcomingEventModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </section>
  );
}
