import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { EventItem } from '../types';
import ImageWithFallback from './ImageWithFallback';
import EventCountdownTimer from './EventCountdownTimer';
import { 
  X, 
  Calendar, 
  MapPin, 
  Share2, 
  Clock, 
  Maximize2,
  Image as ImageIcon,
  Camera,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Sparkles,
  Users,
  CheckCircle2
} from 'lucide-react';

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export default function EventModal({ event, onClose }: EventModalProps) {
  const [activeMediaTab, setActiveMediaTab] = useState<'poster' | 'photos'>('poster');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [showLightbox, setShowLightbox] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Collect all available photos for the event
  const allPhotos: string[] = [];
  if (event?.photos && event.photos.length > 0) {
    allPhotos.push(...event.photos);
  } else if (event?.photoUrl) {
    allPhotos.push(event.photoUrl);
  }

  // Reset tab when event changes
  useEffect(() => {
    setActiveMediaTab('poster');
    setActivePhotoIndex(0);
    setCopied(false);
  }, [event?.id]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showLightbox) {
          setShowLightbox(false);
        } else {
          onClose();
        }
      }
    };
    if (event) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onClose, showLightbox]);

  // Prevent background scrolling without jumping or shifting layout
  useEffect(() => {
    if (!event) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [event]);

  if (!mounted) return null;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentMediaUrl = event ? (
    activeMediaTab === 'poster' 
      ? event.posterUrl 
      : (allPhotos[activePhotoIndex] || event.photoUrl || event.posterUrl)
  ) : '';

  const currentMediaTitle = event ? (
    activeMediaTab === 'poster'
      ? `${event.title} — Official Event Poster`
      : `${event.title} — Event Photo ${allPhotos.length > 1 ? `(${activePhotoIndex + 1}/${allPhotos.length})` : ''}`
  ) : '';

  return createPortal(
    <AnimatePresence>
      {event && (
        <div 
          id="event-modal-portal"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3.5 sm:p-6 overflow-y-auto"
          aria-labelledby="event-modal-title"
          role="dialog"
          aria-modal="true"
        >
          {/* Full-Screen Semi-Transparent Overlay with Subtle Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Centered Modal Container: Matches MemberDetailModal layout and structure */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            id="event-modal-dialog"
            className="relative w-full max-w-2xl bg-[#0B0F19] text-white rounded-2xl sm:rounded-3xl border border-slate-800/80 shadow-2xl shadow-cyan-950/20 overflow-hidden flex flex-col max-h-[90vh] z-10 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Header Identity Banner */}
            <div className="relative bg-gradient-to-br from-[#002855] via-[#001f42] to-[#0a0f1d] text-white p-4 sm:p-5 pb-4 shrink-0 border-b border-slate-800">
              {/* Subtle Ocean Light Glow Effect */}
              <div 
                className="absolute top-0 right-0 w-64 h-32 bg-sky-500/10 blur-2xl pointer-events-none" 
                aria-hidden="true" 
              />

              {/* Top Row: Avenue Tag & Close Button */}
              <div className="flex items-center justify-between gap-2 mb-3 relative z-10">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    event.isUpcoming 
                      ? 'bg-emerald-950/90 border border-emerald-500/40 text-emerald-300' 
                      : 'bg-sky-950/80 text-sky-200 border border-sky-500/30'
                  }`}>
                    {event.isUpcoming ? 'Upcoming Initiative' : 'Concluded & Documented'}
                  </span>
                  <span className="text-[10px] font-black uppercase text-slate-950 bg-[#F7A81B] px-2.5 py-0.5 rounded-full tracking-wide">
                    {event.avenue}
                  </span>
                  {event.isFlagship && (
                    <span className="text-[10px] bg-white/15 border border-white/20 text-white px-2 py-0.5 rounded-full font-bold">
                      Flagship
                    </span>
                  )}
                </div>

                <button
                  id="event-modal-close-btn"
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white transition-all cursor-pointer border border-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Title Banner */}
              <div className="relative z-10 space-y-1">
                <h3 
                  id="event-modal-title"
                  className="text-lg sm:text-2xl font-black text-white tracking-tight leading-tight"
                >
                  {event.title}
                </h3>
                {event.theme && (
                  <p className="text-xs sm:text-sm text-[#F7A81B] font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#F7A81B] shrink-0" />
                    <span>Theme: {event.theme}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Scrollable Content Body */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-slate-200 text-xs sm:text-sm">
              
              {/* Live Countdown Clock Widget for Upcoming Events Only */}
              {event.isUpcoming && (
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-inner">
                  <div className="space-y-1 text-center sm:text-left">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-400 flex items-center justify-center sm:justify-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#F7A81B] animate-pulse" />
                      <span>Live Event Countdown Timer</span>
                    </div>
                    <div className="text-xs text-slate-300 font-medium">
                      Schedule: {event.date} at {event.time}
                    </div>
                  </div>

                  <EventCountdownTimer date={event.date} time={event.time} variant="card" />
                </div>
              )}

              {/* Media Selector Tabs (Poster vs Photos) */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveMediaTab('poster')}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                        activeMediaTab === 'poster'
                          ? 'bg-sky-500 text-slate-950 shadow-md'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Official Poster</span>
                    </button>

                    {allPhotos.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveMediaTab('photos')}
                        className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                          activeMediaTab === 'photos'
                            ? 'bg-sky-500 text-slate-950 shadow-md'
                            : 'text-slate-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>Event Photos ({allPhotos.length})</span>
                      </button>
                    )}
                  </div>

                  {activeMediaTab === 'photos' && allPhotos.length > 1 && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setActivePhotoIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs cursor-pointer border border-slate-700"
                        title="Previous photo"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] text-slate-300 font-mono px-1">
                        {activePhotoIndex + 1}/{allPhotos.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActivePhotoIndex((prev) => (prev + 1) % allPhotos.length)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs cursor-pointer border border-slate-700"
                        title="Next photo"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Event Poster / Image Preview Container */}
                <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-[#070b13] shadow-inner group/poster">
                  <div 
                    onClick={() => setShowLightbox(true)}
                    className="relative w-full min-h-64 sm:min-h-80 max-h-96 bg-[#001833] flex items-center justify-center cursor-pointer overflow-hidden p-2"
                    title="Click to view full screen"
                  >
                    <ImageWithFallback
                      src={currentMediaUrl}
                      fallbackSrc={event.fallbackPosterUrl || '/assets/events/event1.jpg'}
                      alt={currentMediaTitle}
                      className="w-full h-full max-h-96 object-contain rounded-xl group-hover/poster:scale-102 transition-transform duration-300"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowLightbox(true);
                      }}
                      className="absolute bottom-3 right-3 bg-slate-950/85 hover:bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-700/80 shadow-md flex items-center gap-1.5 cursor-pointer backdrop-blur-xs transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#F7A81B]" />
                      <span>View Full Image</span>
                    </button>
                  </div>

                  <div className="bg-slate-950 p-2.5 text-[11px] text-slate-400 text-center font-medium border-t border-slate-800/80 flex items-center justify-between px-4">
                    <span>Official Archive • RCSNSCT District 3206</span>
                    <span className="text-[#F7A81B] font-mono text-[10px] font-bold">
                      {event.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Information Bar */}
              {event.isUpcoming ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-sky-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Schedule</span>
                      <span className="text-white font-semibold">{event.date} ({event.time})</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#F7A81B] shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Venue</span>
                      <span className="text-white font-semibold line-clamp-1">{event.venue}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-sky-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Execution Timeline</span>
                      <span className="text-white font-semibold">{event.date}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold bg-slate-800 text-sky-200 px-2.5 py-1 rounded-md border border-slate-700">
                    Documented Project
                  </span>
                </div>
              )}

              {/* Resource Person if present */}
              {event.resourcePerson && (
                <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-950/80 border border-amber-800/60 flex items-center justify-center text-[#F7A81B] shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">
                      Resource Person / Keynote
                    </span>
                    <span className="text-xs font-bold text-white">
                      {event.resourcePerson}
                    </span>
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="space-y-2">
                <h4 className="font-bold text-sky-400 text-[11px] uppercase tracking-wider">
                  Detailed Project Report &amp; Activity Overview
                </h4>
                <div className="space-y-2 text-slate-200 leading-relaxed whitespace-pre-line text-xs sm:text-sm bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                  {event.fullDescription}
                </div>
              </div>

              {/* Impact / Stats */}
              {event.impactStats && (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-center gap-2.5 text-xs text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-bold text-white block">Project Impact:</span>
                    <span>{event.impactStats}</span>
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-3.5 sm:p-4 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 font-medium"
              >
                <Share2 className="w-3.5 h-3.5 text-[#F7A81B]" />
                <span>{copied ? 'Link Copied!' : 'Share Project Link'}</span>
              </button>

              <button
                id="event-modal-footer-close-btn"
                type="button"
                onClick={onClose}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Close
              </button>
            </div>

          </motion.div>
        </div>
      )}

      {/* Fullscreen High-Resolution Media Lightbox */}
      {showLightbox && event && (
        <div 
          className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 bg-slate-950/95 backdrop-blur-md animate-in fade-in"
          onClick={() => setShowLightbox(false)}
        >
          <div 
            className="relative max-w-4xl max-h-[95vh] w-full flex flex-col items-center bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between p-4 bg-slate-950/80 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black bg-[#F7A81B] text-[#002855] px-2.5 py-0.5 rounded-md uppercase">
                  {event.avenue}
                </span>
                <h4 className="text-sm font-bold text-white line-clamp-1">
                  {currentMediaTitle}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowLightbox(false)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-full p-2 sm:p-4 bg-slate-950 flex items-center justify-center overflow-auto max-h-[80vh]">
              <ImageWithFallback
                src={currentMediaUrl}
                fallbackSrc={event.fallbackPosterUrl || '/assets/events/event1.jpg'}
                alt={event.title}
                className="max-w-full max-h-[75vh] w-auto h-auto object-contain rounded-xl shadow-lg"
              />
            </div>

            {/* Lightbox Footer */}
            <div className="w-full p-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 px-6">
              <span className="font-semibold text-slate-300">
                {event.date}
              </span>
              <button
                type="button"
                onClick={() => setShowLightbox(false)}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 px-4 py-1.5 rounded-xl font-bold transition-colors cursor-pointer"
              >
                Back to Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

