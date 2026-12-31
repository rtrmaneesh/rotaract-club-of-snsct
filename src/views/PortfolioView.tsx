import { useState, useEffect } from 'react';
import { useClubData } from '../context/ClubDataContext';
import { AvenueType, AvenueDetail, EventItem } from '../types';
import ImageWithFallback from '../components/ImageWithFallback';
import EventModal from '../components/EventModal';
import EventCountdownTimer from '../components/EventCountdownTimer';
import { isEventTimerActive } from '../utils/dateTimer';
import { ArrowRight, MapPin, Pencil } from 'lucide-react';

interface PortfolioViewProps {
  onOpenJoin: () => void;
  initialAvenue?: string | null;
}

export type PortfolioAvenueTab =
  | 'All'
  | 'Community Service'
  | 'Club Service'
  | 'Professional Service'
  | 'International Service'
  | 'DPP';

const TAB_CONFIG: { id: PortfolioAvenueTab; label: string }[] = [
  { id: 'All', label: 'All' },
  { id: 'Community Service', label: 'Community Service' },
  { id: 'Club Service', label: 'Club Service' },
  { id: 'Professional Service', label: 'Professional Service' },
  { id: 'International Service', label: 'International Service' },
  { id: 'DPP', label: 'District Projects' },
];

export default function PortfolioView({ onOpenJoin, initialAvenue }: PortfolioViewProps) {
  const { avenues, events, isEditorUnlocked, openManager } = useClubData();
  const [activeTab, setActiveTab] = useState<PortfolioAvenueTab>('All');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    if (initialAvenue) {
      const lower = initialAvenue.toLowerCase();
      const match = TAB_CONFIG.find(
        (t) =>
          t.id.toLowerCase() === lower ||
          t.label.toLowerCase() === lower ||
          (lower.includes('prof') && t.id === 'Professional Service') ||
          (lower.includes('comm') && t.id === 'Community Service') ||
          (lower.includes('club') && t.id === 'Club Service') ||
          (lower.includes('inter') && t.id === 'International Service') ||
          (lower === 'dpp' && t.id === 'DPP')
      );
      if (match) setActiveTab(match.id);
    }
  }, [initialAvenue]);

  const displayAvenues =
    activeTab === 'All'
      ? avenues
      : avenues.filter((a) => {
          if (activeTab === 'Professional Service') {
            return a.id === 'Professional Service' || a.id === 'Professional Development';
          }
          return a.id === activeTab;
        });

  const displayEvents =
    activeTab === 'All'
      ? events
      : events.filter((e) => {
          if (activeTab === 'Professional Service') {
            return e.avenue === 'Professional Service' || e.avenue === 'Professional Development';
          }
          return e.avenue === activeTab;
        });

  const handleOpenProjectModal = (
    proj: { name: string; description: string; impact: string },
    ave: AvenueDetail
  ) => {
    const cleanName = proj.name.toLowerCase().replace(/[^a-z0-9]/g, ' ').trim();
    const matched = events.find((e) => {
      const eTitleClean = e.title.toLowerCase().replace(/[^a-z0-9]/g, ' ').trim();
      const eIdClean = e.id.toLowerCase().replace(/[^a-z0-9]/g, ' ').trim();
      if (eTitleClean === cleanName || eIdClean === cleanName) return true;
      if (cleanName.includes('detective') && (eTitleClean.includes('detective') || eIdClean.includes('detective'))) return true;
      if ((cleanName.includes('femora') || cleanName.includes('frmora')) && (eTitleClean.includes('femora') || eIdClean.includes('femora'))) return true;
      if (cleanName.includes('thirai') && (eTitleClean.includes('thirai') || eIdClean.includes('thirai'))) return true;
      if (cleanName.includes('mind') && (eTitleClean.includes('mind') || eIdClean.includes('mind'))) return true;
      if ((cleanName.includes('uyir') || cleanName.includes('uyiralai')) && (cleanName.includes('phase 2') || cleanName.includes('phase2')) && (eTitleClean.includes('phase 2') || eIdClean.includes('phase-2'))) return true;
      if (cleanName.includes('dheema') && (eTitleClean.includes('dheema') || eIdClean.includes('dheema'))) return true;
      if ((cleanName.includes('partha') || cleanName.includes('paarthaa')) && (eTitleClean.includes('partha') || eIdClean.includes('partha') || eIdClean.includes('paarthaa'))) return true;
      if ((cleanName.includes('pathai') || cleanName.includes('paathai')) && (eTitleClean.includes('pathai') || eIdClean.includes('pathai'))) return true;
      if ((cleanName === 'uyir alai' || cleanName === 'uyiralai') && (e.id === 'uyiralai-dpp' || e.id === 'uyir-alai' || eTitleClean.includes('uyir alai') || eTitleClean.includes('uyiralai'))) return true;
      return false;
    });

    if (matched) {
      setSelectedEvent(matched);
    } else {
      const dynamicEvent: EventItem = {
        id: proj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: proj.name,
        avenue: ave.id as AvenueType,
        date: 'August 2026',
        time: '10:00 AM – 04:00 PM',
        venue: 'SNS College of Technology & District Arenas',
        isUpcoming: false,
        isFlagship: true,
        shortDescription: proj.description,
        fullDescription: `${proj.name} is a signature initiative executed under the ${ave.title} portfolio by the Rotaract Club of SNS College of Technology. ${proj.description}`,
        posterUrl:
          ave.id === 'Community Service'
            ? '/assets/events/event3.jpg'
            : ave.id === 'Club Service'
            ? '/assets/events/event5.jpg'
            : ave.id === 'International Service'
            ? '/assets/events/event4.jpg'
            : ave.id === 'DPP'
            ? '/assets/events/event1.jpg'
            : '/assets/events/event2.jpg',
        seatsTotal: 150,
        seatsBooked: 150,
        attendeeCount: 140,
        registrationFee: 'Free Community Entry',
        leads: [
          { name: ave.directorName, role: `${ave.title} Director` },
          { name: 'Rtr. Smiyla Christy S E', role: 'President' },
        ],
        impactStats: proj.impact || `${ave.title} Impact`,
        tags: [ave.title, proj.name],
      };
      setSelectedEvent(dynamicEvent);
    }
  };

  return (
    <div id="portfolio-view" className="w-full">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200 relative">
        {isEditorUnlocked && (
          <button
            type="button"
            onClick={() => openManager('events')}
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 bg-[#002855] text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-[#001d3d] cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#F7A81B]" />
            <span>Manage Events &amp; Posters</span>
          </button>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Avenues of Service &middot; Tenure 2026&ndash;27
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight">
            Projects &amp; Events
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Initiatives led by student committees across five avenues under our theme ORCA &mdash; One Ripple And Countless Action.
          </p>

          {/* Underline Tabs */}
          <div className="flex items-center gap-6 pt-6 border-b border-slate-200 -mb-[1px] overflow-x-auto scrollbar-none">
            {TAB_CONFIG.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`portfolio-tab-${tab.id.replace(/\s+/g, '-').toLowerCase()}`}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3.5 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-[#002855] font-semibold'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

        {/* Avenues Breakdown */}
        <section className="space-y-14">
          {displayAvenues.map((ave) => (
            <div
              key={ave.id}
              id={`avenue-section-${ave.id.replace(/\s+/g, '-').toLowerCase()}`}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-5 border-b border-slate-200">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 tabular-nums">
                    {ave.statNumber} {ave.statLabel}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                    {ave.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {ave.tagline}
                  </p>
                </div>

                {/* Director & Chairperson Attribution */}
                <div className="flex flex-wrap items-center gap-5 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      <ImageWithFallback
                        src={ave.directorPhoto}
                        fallbackSrc={ave.directorFallbackPhoto || '/assets/team/club-director.jpg'}
                        alt={ave.directorName}
                        avatarInitials={ave.directorName.split(' ').map((n) => n[0]).join('')}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold text-slate-950">{ave.directorName}</div>
                      <div className="text-slate-500">Director</div>
                    </div>
                  </div>

                  {ave.chairName && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                        <ImageWithFallback
                          src={ave.chairPhoto}
                          fallbackSrc={ave.chairFallbackPhoto || '/assets/team/club-chair.jpg'}
                          alt={ave.chairName}
                          avatarInitials={ave.chairName.split(' ').map((n) => n[0]).join('')}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="text-xs">
                        <div className="font-semibold text-slate-950">{ave.chairName}</div>
                        <div className="text-slate-500">Chair</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Clean Project Rows */}
              <div className="divide-y divide-slate-200 border-b border-slate-200">
                {ave.keyProjects.map((proj, idx) => (
                  <button
                    key={`${ave.id}-${proj.name}-${idx}`}
                    id={`key-project-${ave.id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx}`}
                    type="button"
                    onClick={() => handleOpenProjectModal(proj, ave)}
                    className="w-full py-5 text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start group cursor-pointer"
                  >
                    <div className="md:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono-code text-xs text-slate-400">
                        0{idx + 1}
                      </span>
                      <h3 className="font-semibold text-base text-slate-950 group-hover:text-[#002855] transition-colors">
                        {proj.name}
                      </h3>
                    </div>
                    <p className="md:col-span-6 text-sm text-slate-600 leading-relaxed">
                      {proj.description}
                    </p>
                    <div className="md:col-span-2 flex md:justify-end">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#002855] group-hover:translate-x-0.5 transition-transform">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Documented Events Gallery */}
        <section className="space-y-8 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Event Archive
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-1">
                {activeTab === 'All' ? 'All Documented Events' : `${activeTab} Events`}
              </h2>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {displayEvents.length} events
            </span>
          </div>

          {displayEvents.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm text-slate-600">No events listed for this filter yet.</p>
              <button
                type="button"
                onClick={() => setActiveTab('All')}
                className="text-sm font-semibold text-[#002855] hover:underline cursor-pointer"
              >
                Show all events
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {displayEvents.map((evt, idx) => {
                const showTimer = evt.isUpcoming && isEventTimerActive(evt.date, evt.time, 24);
                return (
                  <article
                    key={`portfolio-event-${evt.id || idx}-${idx}`}
                    id={`portfolio-event-${evt.id}`}
                    onClick={() => setSelectedEvent(evt)}
                    className="group cursor-pointer flex flex-col h-full bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 transition-colors"
                  >
                    <div className="aspect-[16/10] bg-slate-900 overflow-hidden flex items-center justify-center relative">
                      <ImageWithFallback
                        src={evt.posterUrl}
                        alt={evt.title}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      {isEditorUnlocked && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openManager('events', evt.id);
                          }}
                          aria-label={`Edit or delete ${evt.title}`}
                          className="absolute top-2 right-2 inline-flex items-center gap-1 bg-slate-950/85 text-white text-[11px] font-medium px-2 py-1 rounded hover:bg-[#002855] cursor-pointer"
                        >
                          <Pencil className="w-3 h-3 text-[#F7A81B]" />
                          <span>Edit</span>
                        </button>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span>{evt.avenue}</span>
                          <span className="tabular-nums">{evt.date}</span>
                        </div>
                        <h3 className="font-semibold text-base text-slate-950 leading-snug group-hover:text-[#002855] transition-colors">
                          {evt.title}
                        </h3>
                        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {evt.shortDescription}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-3 border-t border-slate-100">
                        {showTimer && (
                          <EventCountdownTimer date={evt.date} time={evt.time} variant="inline" />
                        )}
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 text-slate-500 truncate">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{evt.venue}</span>
                          </span>
                          <span className="font-semibold text-[#002855] shrink-0">
                            View &rarr;
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Quiet CTA */}
        <div className="pt-10 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-950">Have a project idea?</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Join an avenue committee and bring your community initiative to life.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenJoin}
            className="self-start sm:self-auto bg-[#002855] hover:bg-[#001d3d] text-white text-sm font-medium px-5 py-2.5 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Join an Avenue</span>
            <ArrowRight className="w-4 h-4 text-[#F7A81B]" />
          </button>
        </div>

      </div>

      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
}
