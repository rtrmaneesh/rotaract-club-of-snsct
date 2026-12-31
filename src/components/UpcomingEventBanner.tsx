import { useState } from 'react';
import { EventItem } from '../types';
import EventCountdownTimer from './EventCountdownTimer';
import ImageWithFallback from './ImageWithFallback';
import UploadUpcomingEventModal from './UploadUpcomingEventModal';
import { getGoogleCalendarUrl, downloadIcsFile, isEventTimerActive } from '../utils/dateTimer';
import { 
  Calendar, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  Download, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Flame,
  Plus,
  Edit3,
  Lock
} from 'lucide-react';

interface UpcomingEventBannerProps {
  upcomingEvents: EventItem[];
  onSelectEvent: (event: EventItem) => void;
}

export default function UpcomingEventBanner({
  upcomingEvents,
  onSelectEvent,
}: UpcomingEventBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  // Filter events: only include events that are future OR within 24 hours of concluding
  const activeUpcomingEvents = (upcomingEvents || []).filter((e) => 
    isEventTimerActive(e.date, e.time, 24)
  );

  const handleOpenUpload = (eventToEdit?: EventItem) => {
    setEditingEvent(eventToEdit || null);
    setIsUploadModalOpen(true);
  };

  // If no active upcoming events (all expired >24h), render an upload invite banner
  if (activeUpcomingEvents.length === 0) {
    return (
      <>
        <div className="relative bg-gradient-to-br from-[#001733] via-[#002855] to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-sky-900/60 shadow-xl overflow-hidden mb-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-[#F7A81B]">
            <Clock className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Next Event Countdown In Preparation
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Previous event timers concluded and were automatically archived after 24 hours. Club coordinators can upload the next upcoming initiative to restart the live timer.
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleOpenUpload()}
              className="inline-flex items-center gap-2 bg-[#F7A81B] hover:bg-amber-400 text-[#002855] px-5 py-2.5 rounded-xl font-black text-xs transition-all shadow-md cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Members Portal: Upload Event Timer</span>
            </button>
          </div>
        </div>

        <UploadUpcomingEventModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
          eventToEdit={editingEvent}
        />
      </>
    );
  }

  const currentEvent = activeUpcomingEvents[currentIndex] || activeUpcomingEvents[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeUpcomingEvents.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeUpcomingEvents.length) % activeUpcomingEvents.length);
  };

  return (
    <>
      <div className="relative bg-gradient-to-br from-[#001733] via-[#002855] to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-sky-900/60 shadow-xl overflow-hidden mb-10">
        {/* Background Decorative Glow */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 bg-[#F7A81B]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 w-64 h-64 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8">
          
          {/* Left Column: Event Details & Badges */}
          <div className="flex-1 space-y-4">
            
            {/* Header Tag Row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider bg-[#F7A81B] text-[#002855] px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                <Flame className="w-3 h-3 text-[#002855]" />
                <span>Next Upcoming Event</span>
              </span>

              <span className="text-[10px] font-extrabold uppercase bg-white/10 text-sky-200 border border-white/10 px-2.5 py-1 rounded-md">
                {currentEvent.avenue}
              </span>

              {currentEvent.isFlagship && (
                <span className="text-[10px] font-extrabold uppercase bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2.5 py-1 rounded-md">
                  ⭐ Flagship Project
                </span>
              )}

              {/* Upload / Edit Button */}
              <button
                type="button"
                onClick={() => handleOpenUpload(currentEvent)}
                className="ml-auto text-[11px] font-bold text-amber-300 hover:text-amber-200 bg-white/5 hover:bg-white/10 border border-amber-400/30 px-2.5 py-1 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow-xs"
                title="Rotaract Members Only — Update Event Timer (Passcode Required)"
              >
                <Lock className="w-3 h-3 text-[#F7A81B]" />
                <span>Members Only</span>
              </button>

              {activeUpcomingEvents.length > 1 && (
                <span className="text-[10px] font-mono text-slate-400">
                  {currentIndex + 1} of {activeUpcomingEvents.length}
                </span>
              )}
            </div>

            {/* Title & Theme */}
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
                {currentEvent.title}
              </h3>
              {currentEvent.theme && (
                <p className="text-xs sm:text-sm text-[#F7A81B] font-semibold mt-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Theme: {currentEvent.theme}</span>
                </p>
              )}
            </div>

            {/* Schedule & Venue Meta */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300 pt-1">
              <div className="flex items-center gap-2 bg-slate-900/60 border border-white/5 px-3 py-2 rounded-xl">
                <Calendar className="w-4 h-4 text-[#F7A81B] shrink-0" />
                <div>
                  <span className="text-slate-400 text-[10px] block uppercase font-bold">Event Schedule</span>
                  <span className="font-semibold text-white">{currentEvent.date} • {currentEvent.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-slate-900/60 border border-white/5 px-3 py-2 rounded-xl">
                <MapPin className="w-4 h-4 text-[#F7A81B] shrink-0" />
                <div>
                  <span className="text-slate-400 text-[10px] block uppercase font-bold">Venue &amp; Location</span>
                  <span className="font-semibold text-white truncate max-w-[200px] block">{currentEvent.venue}</span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed font-normal">
              {currentEvent.shortDescription || currentEvent.fullDescription}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                id="banner-details-btn"
                onClick={() => onSelectEvent(currentEvent)}
                className="bg-[#F7A81B] hover:bg-[#e09714] text-[#002855] px-5 py-2.5 rounded-xl font-black text-xs transition-all shadow-md cursor-pointer flex items-center gap-2"
              >
                <span>View Details &amp; Register</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={getGoogleCalendarUrl(currentEvent)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-sky-200 hover:text-white bg-white/10 hover:bg-white/15 px-3.5 py-2.5 rounded-xl font-semibold border border-white/15 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 text-[#F7A81B]" />
                <span>Add to Google Calendar</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <button
                type="button"
                onClick={() => downloadIcsFile(currentEvent)}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white py-2 px-2.5 font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span>Download (.ICS)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Countdown Clock Display & Image Frame */}
          <div className="w-full lg:w-96 flex flex-col justify-between bg-slate-950/70 border border-white/10 rounded-2xl p-5 sm:p-6 backdrop-blur-md space-y-4 shrink-0 shadow-lg">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#F7A81B] animate-pulse" />
                <span className="text-xs font-black uppercase tracking-wider text-white">
                  Live Countdown Clock
                </span>
              </div>

              {activeUpcomingEvents.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Previous upcoming event"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Next upcoming event"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Full Countdown Display Component */}
            <EventCountdownTimer
              date={currentEvent.date}
              time={currentEvent.time}
              variant="full"
            />

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
              <span className="text-slate-300 font-medium truncate max-w-[180px]">
                {currentEvent.venue}
              </span>
              <span className="text-[#F7A81B] font-mono font-bold">
                {currentEvent.time}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Upload/Edit Modal */}
      <UploadUpcomingEventModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        eventToEdit={editingEvent}
      />
    </>
  );
}
