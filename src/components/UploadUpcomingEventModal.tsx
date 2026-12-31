import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Check,
  AlertCircle,
  LogOut,
  Trash2,
  Edit3,
  Plus,
  CheckCircle2,
  Info,
  Layers,
  FileText,
  ShieldAlert,
  Loader2,
} from 'lucide-react';
import { EventItem, AvenueType } from '../types';
import {
  saveUpcomingEventToCloud,
  deleteUpcomingEventFromCloud,
} from '../services/eventTimerService';
import { useAuth } from '../context/AuthContext';
import { useClubData } from '../context/ClubDataContext';
import ImageWithFallback from './ImageWithFallback';
import { sanitizePosterUrl } from '../utils/cloudValidation';

interface UploadUpcomingEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEventSaved?: (savedEvent: EventItem) => void;
  eventToEdit?: EventItem | null;
}

const AVENUE_OPTIONS: AvenueType[] = [
  'Club Service',
  'Community Service',
  'Professional Service',
  'International Service',
  'DPP',
  'Public Relations',
  'Editorial',
];

const POSTER_PRESETS = [
  { label: 'Flagship', url: '/assets/events/event1.jpg' },
  { label: 'Workshop', url: '/assets/events/event2.jpg' },
  { label: 'Community', url: '/assets/events/event3.jpg' },
  { label: 'International', url: '/assets/events/event4.jpg' },
  { label: 'Fellowship', url: '/assets/events/event5.jpg' },
];

export default function UploadUpcomingEventModal({
  isOpen,
  onClose,
  onEventSaved,
  eventToEdit = null,
}: UploadUpcomingEventModalProps) {
  const {
    user,
    isAdmin,
    isCheckingRole,
    authError,
    signInWithGoogle,
    signOutUser,
  } = useAuth();
  const { upcomingEvents } = useClubData();

  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'form' | 'manage'>('form');
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [eventId, setEventId] = useState('');
  const [title, setTitle] = useState('');
  const [tamilTitle, setTamilTitle] = useState('');
  const [avenue, setAvenue] = useState<AvenueType>('Club Service');
  const [rawDate, setRawDate] = useState('');
  const [displayDate, setDisplayDate] = useState('');
  const [time, setTime] = useState('10:30 AM – 01:30 PM');
  const [venue, setVenue] = useState('C-Block Seminar Hall, SNS College of Technology');
  const [theme, setTheme] = useState('');
  const [resourcePerson, setResourcePerson] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState('/assets/events/event1.jpg');
  const [isFlagship, setIsFlagship] = useState(true);
  const [registrationFee, setRegistrationFee] = useState('Free Registration for Students');

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (eventToEdit) {
      setEventId(eventToEdit.id);
      setTitle(eventToEdit.title);
      setTamilTitle(eventToEdit.tamilTitle || '');
      setAvenue(eventToEdit.avenue);
      setDisplayDate(eventToEdit.date);
      setTime(eventToEdit.time);
      setVenue(eventToEdit.venue);
      setTheme(eventToEdit.theme || '');
      setResourcePerson(eventToEdit.resourcePerson || '');
      setShortDescription(eventToEdit.shortDescription);
      setFullDescription(eventToEdit.fullDescription || '');
      setPosterUrl(eventToEdit.posterUrl || '/assets/events/event1.jpg');
      setIsFlagship(eventToEdit.isFlagship ?? true);
      setRegistrationFee(eventToEdit.registrationFee || 'Free Registration for Students');
      setActiveTab('form');
    } else {
      resetForm();
    }
  }, [eventToEdit, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const resetForm = () => {
    setEventId('');
    setTitle('');
    setTamilTitle('');
    setAvenue('Club Service');
    setRawDate('');
    setDisplayDate('');
    setTime('10:30 AM – 01:30 PM');
    setVenue('C-Block Seminar Hall, SNS College of Technology');
    setTheme('');
    setResourcePerson('');
    setShortDescription('');
    setFullDescription('');
    setPosterUrl('/assets/events/event1.jpg');
    setIsFlagship(true);
    setRegistrationFee('Free Registration for Students');
    setSaveSuccess(false);
    setFormError('');
  };

  const handleDateChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setRawDate(val);
    if (val) {
      const parts = val.split('-');
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        const monthNames = [
          'January', 'February', 'March', 'April', 'May', 'June',
          'July', 'August', 'September', 'October', 'November', 'December',
        ];
        setDisplayDate(`${monthNames[month]} ${String(day).padStart(2, '0')}, ${year}`);
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;

    setFormError('');
    setIsSaving(true);
    try {
      const result = await saveUpcomingEventToCloud(
        {
          id: eventId || undefined,
          title,
          tamilTitle: tamilTitle || undefined,
          avenue,
          date: displayDate,
          time,
          venue,
          theme: theme || undefined,
          resourcePerson: resourcePerson || undefined,
          shortDescription,
          fullDescription,
          posterUrl,
          isUpcoming: true,
          isFlagship,
          registrationFee,
        },
        user.uid
      );

      if (!result.ok || !result.event) {
        const firstErr = result.errors ? Object.values(result.errors)[0] : 'Please check your event details.';
        setFormError(firstErr);
        return;
      }

      setSaveSuccess(true);
      if (onEventSaved) onEventSaved(result.event);

      setTimeout(() => {
        setSaveSuccess(false);
        onClose();
      }, 900);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save event to the shared database.';
      setFormError(msg.includes('Missing or insufficient permissions')
        ? 'You do not have permission to update events. Please verify your coordinator account.'
        : 'Unable to publish event right now. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!user || !isAdmin) return;
    setDeletingId(id);
    setFormError('');
    try {
      await deleteUpcomingEventFromCloud(id, user.uid);
      setConfirmDeleteId(null);
      if (eventId === id) resetForm();
    } catch {
      setFormError('Unable to delete event right now. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditItem = (item: EventItem) => {
    setEventId(item.id);
    setTitle(item.title);
    setTamilTitle(item.tamilTitle || '');
    setAvenue(item.avenue);
    setDisplayDate(item.date);
    setTime(item.time);
    setVenue(item.venue);
    setTheme(item.theme || '');
    setResourcePerson(item.resourcePerson || '');
    setShortDescription(item.shortDescription);
    setFullDescription(item.fullDescription || '');
    setPosterUrl(item.posterUrl || '/assets/events/event1.jpg');
    setIsFlagship(item.isFlagship ?? true);
    setRegistrationFee(item.registrationFee || 'Free Registration');
    setActiveTab('form');
  };

  if (!mounted) return null;

  const previewUrl = sanitizePosterUrl(posterUrl, '/assets/events/event1.jpg');

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-2xl overflow-hidden z-10 my-8 max-h-[92vh] flex flex-col text-slate-900"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#002855]">
                  Synced Event Timer
                </p>
                <h3 className="text-lg font-bold text-slate-950">
                  Upcoming Event &amp; Timer Updates
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!user ? (
              <div className="p-8 sm:p-10 space-y-5 text-center">
                <div className="space-y-1.5 max-w-sm mx-auto">
                  <h4 className="text-lg font-bold text-slate-950">Coordinator Sign-In Required</h4>
                  <p className="text-sm text-slate-600">
                    Sign in with an authorized Google account to publish or update upcoming event timers for all visitors.
                  </p>
                </div>

                {authError && (
                  <p className="text-xs text-rose-600 inline-flex items-center justify-center gap-1.5 max-w-sm mx-auto">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{authError}</span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="px-6 py-2.5 bg-[#002855] hover:bg-[#001d3d] text-white font-medium text-sm rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>Sign in with Google</span>
                </button>
              </div>
            ) : isCheckingRole ? (
              <div className="p-10 text-center space-y-3">
                <Loader2 className="w-5 h-5 animate-spin text-[#002855] mx-auto" />
                <p className="text-sm text-slate-600">Verifying coordinator access...</p>
              </div>
            ) : !isAdmin ? (
              <div className="p-8 sm:p-10 space-y-4 text-center">
                <div className="w-11 h-11 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mx-auto">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 max-w-md mx-auto">
                  <h4 className="text-lg font-bold text-slate-950">Access Pending</h4>
                  <p className="text-sm text-slate-600">
                    Signed in as <strong>{user.email}</strong>, which is not yet authorized to edit club event timers. Share your UID below with the club admin to request access.
                  </p>
                  <p className="text-xs font-mono-code bg-slate-100 border border-slate-200 rounded px-3 py-2 text-slate-700 break-all select-all">
                    {user.uid}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('form')}
                      className={`text-sm font-medium pb-1 border-b-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        activeTab === 'form'
                          ? 'border-[#002855] text-[#002855] font-semibold'
                          : 'border-transparent text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{eventId ? 'Edit Event' : 'New Event'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('manage')}
                      className={`text-sm font-medium pb-1 border-b-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                        activeTab === 'manage'
                          ? 'border-[#002855] text-[#002855] font-semibold'
                          : 'border-transparent text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Synced ({upcomingEvents.length})</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    {eventId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        className="text-xs font-medium text-[#002855] hover:underline cursor-pointer"
                      >
                        + Blank Form
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void signOutUser()}
                      className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-md p-3 text-xs text-slate-600 flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#002855] shrink-0 mt-0.5" />
                  <p>
                    Changes publish live to all devices immediately. Countdown timers automatically hide <strong>24 hours</strong> after the scheduled event time.
                  </p>
                </div>

                {formError && (
                  <p className="text-xs text-rose-600 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{formError}</span>
                  </p>
                )}

                {activeTab === 'form' ? (
                  <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4 text-sm">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Event Title <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={160}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Annual Blood Donation Drive"
                        className="w-full px-3.5 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Tamil Title (Optional)
                        </label>
                        <input
                          type="text"
                          maxLength={160}
                          value={tamilTitle}
                          onChange={(e) => setTamilTitle(e.target.value)}
                          placeholder="Optional regional title"
                          className="w-full px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-sm"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Avenue <span className="text-rose-600">*</span>
                        </label>
                        <select
                          value={avenue}
                          onChange={(e) => setAvenue(e.target.value as AvenueType)}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white text-slate-900 focus:border-[#002855] focus:outline-hidden text-sm"
                        >
                          {AVENUE_OPTIONS.map((av) => (
                            <option key={av} value={av}>
                              {av}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Event Date <span className="text-rose-600">*</span>
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="date"
                            value={rawDate}
                            onChange={handleDateChange}
                            className="px-2 py-2 rounded-md border border-slate-300 text-slate-900 text-xs focus:border-[#002855] focus:outline-hidden cursor-pointer"
                          />
                          <input
                            type="text"
                            required
                            maxLength={64}
                            value={displayDate}
                            onChange={(e) => setDisplayDate(e.target.value)}
                            placeholder="e.g. January 15, 2027"
                            className="flex-1 min-w-0 px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-xs"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Time / Schedule
                        </label>
                        <input
                          type="text"
                          maxLength={64}
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          placeholder="10:30 AM – 01:30 PM"
                          className="w-full px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Venue</label>
                      <input
                        type="text"
                        maxLength={200}
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Theme (Optional)
                        </label>
                        <input
                          type="text"
                          maxLength={160}
                          value={theme}
                          onChange={(e) => setTheme(e.target.value)}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">
                          Resource Person / Chief Guest
                        </label>
                        <input
                          type="text"
                          maxLength={160}
                          value={resourcePerson}
                          onChange={(e) => setResourcePerson(e.target.value)}
                          className="w-full px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Short Summary
                      </label>
                      <textarea
                        rows={2}
                        maxLength={500}
                        value={shortDescription}
                        onChange={(e) => setShortDescription(e.target.value)}
                        className="w-full px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-xs"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700 block">
                        Event Poster URL (Web or Google Drive link)
                      </label>
                      <div className="flex items-center gap-3">
                        <ImageWithFallback
                          src={previewUrl}
                          alt="Poster preview"
                          className="w-12 h-12 object-cover rounded-md border border-slate-200 shrink-0 bg-slate-100"
                        />
                        <input
                          type="text"
                          maxLength={2048}
                          value={posterUrl}
                          onChange={(e) => setPosterUrl(e.target.value)}
                          placeholder="https://... or Google Drive share link"
                          className="flex-1 min-w-0 px-3 py-2 rounded-md border border-slate-300 text-slate-900 focus:border-[#002855] focus:outline-hidden text-xs"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-slate-500 mr-1">Presets:</span>
                        {POSTER_PRESETS.map((preset) => (
                          <button
                            key={preset.url}
                            type="button"
                            onClick={() => setPosterUrl(preset.url)}
                            className={`px-2 py-1 text-[11px] rounded border cursor-pointer transition-colors ${
                              posterUrl === preset.url
                                ? 'border-[#002855] bg-[#002855] text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isFlagship}
                          onChange={(e) => setIsFlagship(e.target.checked)}
                          className="accent-[#002855]"
                        />
                        <span>Mark as Flagship Event</span>
                      </label>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500">Fee:</span>
                        <input
                          type="text"
                          maxLength={120}
                          value={registrationFee}
                          onChange={(e) => setRegistrationFee(e.target.value)}
                          className="px-2.5 py-1 rounded-md border border-slate-300 text-xs text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="px-5 py-2 bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium rounded-md transition-colors cursor-pointer inline-flex items-center gap-1.5 disabled:opacity-50"
                      >
                        {saveSuccess ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Published Live</span>
                          </>
                        ) : isSaving ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Publishing...</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>{eventId ? 'Update Event Timer' : 'Publish Event Timer'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-3">
                    {upcomingEvents.length === 0 ? (
                      <div className="text-center py-10 space-y-2">
                        <FileText className="w-7 h-7 text-slate-400 mx-auto" />
                        <p className="text-sm text-slate-600">No upcoming events published yet.</p>
                        <button
                          type="button"
                          onClick={() => setActiveTab('form')}
                          className="text-xs font-semibold text-[#002855] hover:underline cursor-pointer"
                        >
                          + Create upcoming event
                        </button>
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg max-h-72 overflow-y-auto">
                        {upcomingEvents.map((item) => (
                          <div
                            key={item.id}
                            className="p-3.5 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-sm text-slate-950 truncate">
                                {item.title}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.avenue} &middot; {item.date} &middot; {item.time}
                              </p>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleEditItem(item)}
                                className="p-1.5 rounded hover:bg-slate-100 text-slate-600 cursor-pointer"
                                title="Edit event"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              {confirmDeleteId === item.id ? (
                                <button
                                  type="button"
                                  disabled={deletingId === item.id}
                                  onClick={() => void handleDeleteEvent(item.id)}
                                  className="px-2 py-1 text-xs font-medium bg-rose-600 text-white rounded cursor-pointer disabled:opacity-50"
                                >
                                  {deletingId === item.id ? 'Removing...' : 'Confirm'}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  className="p-1.5 rounded hover:bg-rose-50 text-rose-600 cursor-pointer"
                                  title="Delete event"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
