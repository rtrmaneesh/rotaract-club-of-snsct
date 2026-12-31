import { useState } from 'react';
import { CLUB_INFO } from '../data/clubData';
import { useClubData } from '../context/ClubDataContext';
import ImageWithFallback from './ImageWithFallback';
import EventCountdownTimer from './EventCountdownTimer';
import UploadUpcomingEventModal from './UploadUpcomingEventModal';
import { isEventTimerActive } from '../utils/dateTimer';
import {
  ArrowRight,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Lock,
  Pencil,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenJoin: () => void;
  onExploreProjects?: () => void;
}

export default function HeroSection({ onOpenJoin, onExploreProjects }: HeroSectionProps) {
  const { events, siteContent, isEditorUnlocked, openManager } = useClubData();
  const hero = siteContent.hero;
  const [currentEventIdx, setCurrentEventIdx] = useState(0);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Only include upcoming events whose timer is still active (within 24h post-event)
  const upcomingEvents = (events || []).filter(
    (e) => e.isUpcoming && isEventTimerActive(e.date, e.time, 24)
  );

  const currentEvent = upcomingEvents[currentEventIdx] || upcomingEvents[0] || null;

  const handleNextEvent = () => {
    if (upcomingEvents.length > 0) {
      setCurrentEventIdx((prev) => (prev + 1) % upcomingEvents.length);
    }
  };

  const handlePrevEvent = () => {
    if (upcomingEvents.length > 0) {
      setCurrentEventIdx((prev) => (prev - 1 + upcomingEvents.length) % upcomingEvents.length);
    }
  };

  const facts = hero.facts && hero.facts.length > 0 ? hero.facts : [
    { value: '2023', label: 'Year Founded' },
    { value: '100+', label: 'Active Members' },
    { value: '5', label: 'Focus Areas' },
    { value: '3206', label: 'Rotaract District' },
  ];

  return (
    <section id="hero-section" className="bg-white border-b border-slate-200/90 relative">
      {isEditorUnlocked && (
        <button
          type="button"
          onClick={() => openManager('hero')}
          className="absolute top-3 right-4 z-10 inline-flex items-center gap-1.5 bg-[#002855] text-white text-xs font-medium px-3 py-1.5 rounded-md shadow-sm hover:bg-[#001d3d] cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5 text-[#F7A81B]" />
          <span>Edit Hero &amp; Photo</span>
        </button>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-14">

        {/* Asymmetric Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left: Concise Identity & CTA */}
          <div className={`${hero.heroPhotoUrl ? 'lg:col-span-6' : 'lg:col-span-10'} space-y-6`}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              {hero.eyebrow || `Rotaract District 3206 · Club ID: 8825947`}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold text-slate-950 tracking-tight leading-[1.08]">
              {hero.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {hero.subtitlePrefix}{' '}
              <span className="text-slate-900 font-semibold">
                {hero.subtitleHighlight}
              </span>.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-join-roster-btn"
                type="button"
                onClick={onOpenJoin}
                className="bg-[#002855] hover:bg-[#001d3d] text-white px-6 py-3 rounded-md font-medium text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#F7A81B]" />
              </button>

              <button
                id="hero-explore-events-btn"
                type="button"
                onClick={onExploreProjects}
                className="text-sm font-semibold text-slate-800 hover:text-[#002855] inline-flex items-center gap-1.5 py-3 px-2 transition-colors cursor-pointer"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Single Crisp Campus Photograph */}
          {hero.heroPhotoUrl && (
            <div className="lg:col-span-6">
              <figure className="space-y-2.5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100 border border-slate-200 relative group">
                  <ImageWithFallback
                    src={hero.heroPhotoUrl}
                    fallbackSrc="/assets/aistudio/group_photo_77eabaac.jpeg"
                    alt={hero.heroPhotoAlt || 'Rotaract Club of SNS College of Technology members'}
                    className="w-full h-full object-cover object-[center_58%]"
                  />
                  {isEditorUnlocked && (
                    <button
                      type="button"
                      onClick={() => openManager('hero')}
                      className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-slate-950/80 text-white text-xs font-medium px-2.5 py-1.5 rounded hover:bg-slate-900 cursor-pointer"
                    >
                      <Pencil className="w-3 h-3 text-[#F7A81B]" />
                      <span>Edit / Delete Photo</span>
                    </button>
                  )}
                </div>
                {hero.heroPhotoCaption && (
                  <figcaption className="text-xs text-slate-500">
                    {hero.heroPhotoCaption}
                  </figcaption>
                )}
              </figure>
            </div>
          )}

        </div>

        {/* Hairline Key Facts Row */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-8">
          {facts.map((fact, idx) => (
            <div key={`${fact.label}-${idx}`} className="space-y-1">
              <div className="text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight tabular-nums">
                {fact.value}
              </div>
              <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                {fact.label}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Compact Upcoming Event Timer Strip */}
      <div className="bg-[#FAFAF8] border-t border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

            {currentEvent ? (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#002855] shrink-0">
                    Next Event
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm sm:text-base text-slate-950 truncate">
                      {currentEvent.title}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-0.5">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{currentEvent.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{currentEvent.venue}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <EventCountdownTimer
                    date={currentEvent.date}
                    time={currentEvent.time}
                    variant="compact"
                  />

                  {upcomingEvents.length > 1 && (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrevEvent}
                        aria-label="Previous upcoming event"
                        className="p-1.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextEvent}
                        aria-label="Next upcoming event"
                        className="p-1.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsUploadModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#002855] border border-slate-200 bg-white hover:border-slate-300 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                    title="Rotaract Members Only — Upload & Update Event Timers"
                  >
                    <Lock className="w-3 h-3" />
                    <span>Members Only</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Upcoming Schedule
                  </span>
                  <span className="text-sm text-slate-700">
                    No active countdown right now. Timers clear automatically 24 hours after an event concludes.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(true)}
                  className="self-start lg:self-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#002855] hover:bg-white border border-slate-300 px-3.5 py-2 rounded-md transition-colors cursor-pointer shrink-0"
                  title="Rotaract Members Only — Upload & Update Event Timers"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Members Only: Update Event</span>
                </button>
              </>
            )}

          </div>
        </div>
      </div>

      {/* Passcode-Protected Upcoming Event Uploader */}
      <UploadUpcomingEventModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </section>
  );
}
