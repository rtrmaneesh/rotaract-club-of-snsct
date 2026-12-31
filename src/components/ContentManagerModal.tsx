import React, { useEffect, useState } from 'react';
import {
  X,
  Lock,
  Unlock,
  Trash2,
  Plus,
  RotateCcw,
  Check,
  AlertCircle,
  Image as ImageIcon,
  Save,
  LogIn,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useClubData, ContentManagerTab } from '../context/ClubDataContext';
import { useAuth } from '../context/AuthContext';
import { verifySecretCode } from '../utils/secretCode';
import {
  isPhotoUrlValidForSave,
  normalizeSiteContentDocUrls,
  PRESET_IMAGE_OPTIONS,
  SiteContentAbout,
  SiteContentClubInfo,
  SiteContentFooter,
  SiteContentHelp,
  SiteContentHero,
  SiteFaqItem,
  SiteHiddenIds,
} from '../utils/siteContentHelpers';
import { sanitizeDocId } from '../utils/cloudValidation';
import { extractGoogleDriveId } from '../utils/imageUrl';
import ImageWithFallback from './ImageWithFallback';
import type { AvenueDetail, AvenueType, BoardMember, EventItem, GalleryPhoto, ScrapbookEdition } from '../types';

const TABS: { id: ContentManagerTab; label: string }[] = [
  { id: 'hero', label: 'Hero & Club' },
  { id: 'about', label: 'About Us' },
  { id: 'team', label: 'Team & Photos' },
  { id: 'events', label: 'Events & Avenues' },
  { id: 'scrapbooks', label: 'Scrapbooks' },
  { id: 'help', label: 'Help & FAQs' },
  { id: 'gallery', label: 'Gallery Photos' },
  { id: 'hidden', label: 'Deleted Items' },
];

const AVENUE_OPTIONS: AvenueType[] = [
  'Community Service',
  'Club Service',
  'Professional Service',
  'Professional Development',
  'International Service',
  'DPP',
  'Public Relations',
  'Editorial',
];

const FAQ_CATEGORIES: SiteFaqItem['category'][] = [
  'Membership',
  'Projects',
  'Certificates',
  'Rotary',
  'Leadership',
];

const GALLERY_CATEGORIES: GalleryPhoto['category'][] = [
  'Community',
  'Installation',
  'Fellowship & Sports',
  'Workshops',
];

const inputCls =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:border-[#002855] focus:outline-hidden';
const labelCls = 'block text-xs font-semibold text-slate-700 mb-1';

function PhotoField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  const driveId = value ? extractGoogleDriveId(value) : null;
  const isInvalid = Boolean(value.trim()) && !isPhotoUrlValidForSave(value);

  const handleChange = (raw: string) => {
    const trimmed = raw.trim();
    const detectedId = extractGoogleDriveId(trimmed);
    // Immediately replace pasted Google Drive share links or raw Drive IDs with the direct image URL
    if (
      detectedId &&
      (trimmed.includes('drive.google.com') ||
        trimmed.includes('googleusercontent.com') ||
        /^[a-zA-Z0-9_-]{25,45}$/.test(trimmed))
    ) {
      onChange(`https://lh3.googleusercontent.com/d/${detectedId}`);
      return;
    }
    onChange(raw);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold text-slate-700">{label}</label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] font-medium text-rose-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>Remove photo</span>
          </button>
        )}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={
            placeholder || 'Paste Google Drive link, file ID, https://..., or /assets/...'
          }
          className={inputCls}
        />
        <select
          aria-label={`Choose preset image for ${label}`}
          value=""
          onChange={(e) => {
            if (e.target.value) onChange(e.target.value);
          }}
          className="px-2.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-md text-slate-700 shrink-0 cursor-pointer"
        >
          <option value="">Presets...</option>
          {PRESET_IMAGE_OPTIONS.map((p) => (
            <option key={p.url} value={p.url}>
              {p.label}
            </option>
          ))}
        </select>
      </div>
      {isInvalid ? (
        <p className="text-[11px] text-rose-700 font-medium inline-flex items-center gap-1">
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>Use a Google Drive share link, web URL, or /assets/... path (not a local base64 file).</span>
        </p>
      ) : driveId ? (
        <p className="text-[11px] text-emerald-700 font-medium inline-flex items-center gap-1">
          <Check className="w-3 h-3 shrink-0" />
          <span>Google Drive link ready — make sure Drive sharing is set to &ldquo;Anyone with the link&rdquo;.</span>
        </p>
      ) : null}
      {value && !isInvalid && (
        <div className="flex items-center gap-2 pt-1">
          <div className="w-16 h-12 rounded border border-slate-200 bg-slate-100 overflow-hidden shrink-0">
            <ImageWithFallback
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[11px] text-slate-500 truncate">{value}</span>
        </div>
      )}
    </div>
  );
}

export default function ContentManagerModal() {
  const {
    isManagerOpen,
    closeManager,
    managerInitialTab,
    managerFocusId,
    isEditorUnlocked,
    unlockEditor,
    lockEditor,
    siteContent,
    boardMembers,
    events,
    avenues,
    scrapbookEditions,
    galleryPhotos,
    updateSiteSection,
    resetSiteSection,
    saveMember,
    deleteMember,
    saveEvent,
    deleteEvent,
    saveScrapbook,
    deleteScrapbook,
    saveAvenue,
    deleteAvenue,
    saveGalleryPhoto,
    deleteGalleryPhoto,
    restoreHiddenItem,
  } = useClubData();

  const { user, isAdmin, isAuthReady, authError, signInWithGoogle, clearAuthError } = useAuth();

  // Lock screen state
  const [codeInput, setCodeInput] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Navigation & feedback state
  const [activeTab, setActiveTab] = useState<ContentManagerTab>('hero');
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Editable drafts
  const [heroDraft, setHeroDraft] = useState<SiteContentHero>(siteContent.hero);
  const [clubDraft, setClubDraft] = useState<SiteContentClubInfo>(siteContent.clubInfo);
  const [footerDraft, setFooterDraft] = useState<SiteContentFooter>(siteContent.footer);
  const [aboutDraft, setAboutDraft] = useState<SiteContentAbout>(siteContent.about);
  const [helpDraft, setHelpDraft] = useState<SiteContentHelp>(siteContent.help);

  // Selected entity editors
  const [editingMember, setEditingMember] = useState<BoardMember | null>(null);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [editingAvenue, setEditingAvenue] = useState<AvenueDetail | null>(null);
  const [editingScrapbook, setEditingScrapbook] = useState<ScrapbookEdition | null>(null);
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!isManagerOpen) return;
    setActiveTab(managerInitialTab || 'hero');
    setHeroDraft(siteContent.hero);
    setClubDraft(siteContent.clubInfo);
    setFooterDraft(siteContent.footer);
    setAboutDraft(siteContent.about);
    setHelpDraft(siteContent.help);
    setFeedback(null);
    setConfirmDeleteId(null);

    if (managerInitialTab === 'team' && managerFocusId) {
      setEditingMember(boardMembers.find((m) => m.id === managerFocusId) || null);
    } else if (managerInitialTab === 'events' && managerFocusId) {
      setEditingEvent(events.find((e) => e.id === managerFocusId) || null);
    } else if (managerInitialTab === 'scrapbooks' && managerFocusId) {
      setEditingScrapbook(scrapbookEditions.find((s) => s.id === managerFocusId) || null);
    } else {
      setEditingMember(null);
      setEditingEvent(null);
      setEditingAvenue(null);
      setEditingScrapbook(null);
      setEditingPhoto(null);
    }
  }, [
    isManagerOpen,
    managerInitialTab,
    managerFocusId,
    siteContent,
    boardMembers,
    events,
    scrapbookEditions,
  ]);

  if (!isManagerOpen) return null;

  const notify = (type: 'ok' | 'err', text: string) => {
    setFeedback({ type, text });
    if (type === 'ok') {
      setTimeout(() => setFeedback((cur) => (cur?.text === text ? null : cur)), 3500);
    }
  };

  const requireAdminUid = (): string | null => {
    if (!isAdmin || !user?.uid) {
      notify('err', 'Please sign in with an authorized Google Admin account to save changes live.');
      return null;
    }
    return user.uid;
  };

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeError(null);
    setIsVerifying(true);
    try {
      const ok = await verifySecretCode(codeInput);
      if (ok) {
        unlockEditor();
        setCodeInput('');
      } else {
        setCodeError('Incorrect secret code. Access denied.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSignIn = async () => {
    clearAuthError();
    const ok = await signInWithGoogle();
    if (ok) {
      notify('ok', 'Signed in successfully.');
    }
  };

  const runSave = async (action: (uid: string) => Promise<void>, okMessage: string) => {
    const uid = requireAdminUid();
    if (!uid) return;
    setIsSaving(true);
    try {
      await action(uid);
      notify('ok', okMessage);
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to save changes.');
    } finally {
      setIsSaving(false);
    }
  };

  const hiddenCounts =
    siteContent.hidden.members.length +
    siteContent.hidden.events.length +
    siteContent.hidden.scrapbooks.length +
    siteContent.hidden.gallery.length +
    siteContent.hidden.avenues.length;

  return (
    <div
      id="content-manager-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeManager();
      }}
    >
      <div
        id="content-manager-modal"
        className="bg-[#FAFAF8] text-slate-900 rounded-xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#002855] text-white px-5 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-md bg-white/10 flex items-center justify-center shrink-0">
              {isEditorUnlocked ? (
                <Unlock className="w-4 h-4 text-[#F7A81B]" />
              ) : (
                <Lock className="w-4 h-4 text-[#F7A81B]" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold leading-tight truncate">
                Site Content &amp; Photo Manager
              </h2>
              <p className="text-xs text-slate-300 truncate">
                {isEditorUnlocked
                  ? 'Changes sync live to all visitors and devices.'
                  : 'Enter the secret code to unlock editing and deletion.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isEditorUnlocked && (
              <button
                type="button"
                onClick={lockEditor}
                className="text-xs font-medium px-3 py-1.5 rounded-md border border-white/25 hover:bg-white/10 text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Lock</span>
              </button>
            )}
            <button
              id="close-content-manager-btn"
              type="button"
              onClick={closeManager}
              aria-label="Close content manager"
              className="p-1.5 rounded-md text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Locked View */}
        {!isEditorUnlocked ? (
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center bg-white">
            <form onSubmit={handleUnlockSubmit} className="w-full max-w-sm space-y-5">
              <div className="space-y-1.5 text-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-[#002855] flex items-center justify-center mx-auto mb-3">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-950">Enter Secret Code</h3>
                <p className="text-sm text-slate-600">
                  Authorized editors can edit or delete any photo and section across the website.
                </p>
              </div>

              <div>
                <label htmlFor="content-manager-secret-input" className={labelCls}>
                  Secret Code
                </label>
                <div className="relative">
                  <input
                    id="content-manager-secret-input"
                    type={showCode ? 'text' : 'password'}
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value);
                      setCodeError(null);
                    }}
                    placeholder="Enter secret code"
                    autoFocus
                    className={`${inputCls} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode((s) => !s)}
                    aria-label={showCode ? 'Hide code' : 'Show code'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {codeError && (
                  <p
                    id="content-manager-secret-error"
                    className="text-xs text-rose-700 font-medium mt-1.5 inline-flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{codeError}</span>
                  </p>
                )}
              </div>

              <button
                id="content-manager-unlock-btn"
                type="submit"
                disabled={isVerifying || !codeInput.trim()}
                className="w-full bg-[#002855] hover:bg-[#001d3d] disabled:opacity-60 text-white font-medium text-sm py-2.5 px-4 rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Unlock className="w-4 h-4 text-[#F7A81B]" />
                <span>{isVerifying ? 'Checking...' : 'Unlock Editor'}</span>
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Admin Auth Banner */}
            {isAuthReady && !isAdmin && (
              <div className="bg-amber-50 border-b border-amber-200 px-5 py-3 flex flex-col gap-2 shrink-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-amber-950 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      Editor unlocked. To publish edits or deletions live to all devices, sign in with an authorized Google Admin account.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignIn}
                    className="self-start sm:self-auto bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5 text-[#F7A81B]" />
                    <span>Sign in with Google</span>
                  </button>
                </div>
                {authError && (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-md px-3 py-2 text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                )}
              </div>
            )}

            {/* Status Toast Inside Modal */}
            {feedback && (
              <div
                className={`px-5 py-2.5 text-xs font-medium flex items-center gap-2 border-b shrink-0 ${
                  feedback.type === 'ok'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                {feedback.type === 'ok' ? (
                  <Check className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            {/* Tabs */}
            <div className="bg-white border-b border-slate-200 px-4 flex items-center gap-1 overflow-x-auto scrollbar-none shrink-0">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`cm-tab-${tab.id}`}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setConfirmDeleteId(null);
                    }}
                    className={`relative px-3.5 py-3 text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-[#002855] font-semibold'
                        : 'text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <span>
                      {tab.label}
                      {tab.id === 'hidden' && hiddenCounts > 0 ? ` (${hiddenCounts})` : ''}
                    </span>
                    {active && <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* HERO, CLUB INFO & FOOTER */}
              {activeTab === 'hero' && (
                <div className="space-y-8">
                  <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-950">Hero Section &amp; Group Photo</h3>
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() =>
                          runSave((uid) => resetSiteSection('hero', uid), 'Hero reset to default.')
                        }
                        className="text-xs text-slate-600 hover:text-slate-950 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                    <PhotoField
                      label="Hero Group Photo URL"
                      value={heroDraft.heroPhotoUrl}
                      onChange={(val) => setHeroDraft({ ...heroDraft, heroPhotoUrl: val })}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Eyebrow Text</label>
                        <input
                          value={heroDraft.eyebrow}
                          onChange={(e) => setHeroDraft({ ...heroDraft, eyebrow: e.target.value })}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Hero Photo Caption</label>
                        <input
                          value={heroDraft.heroPhotoCaption}
                          onChange={(e) =>
                            setHeroDraft({ ...heroDraft, heroPhotoCaption: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Main Headline</label>
                      <input
                        value={heroDraft.title}
                        onChange={(e) => setHeroDraft({ ...heroDraft, title: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Subtitle Prefix</label>
                        <input
                          value={heroDraft.subtitlePrefix}
                          onChange={(e) =>
                            setHeroDraft({ ...heroDraft, subtitlePrefix: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Highlighted Theme Text</label>
                        <input
                          value={heroDraft.subtitleHighlight}
                          onChange={(e) =>
                            setHeroDraft({ ...heroDraft, subtitleHighlight: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {heroDraft.facts.map((fact, idx) => (
                        <div key={idx} className="space-y-1.5 p-2.5 rounded bg-slate-50 border border-slate-200">
                          <input
                            value={fact.value}
                            onChange={(e) => {
                              const next = [...heroDraft.facts];
                              next[idx] = { ...next[idx], value: e.target.value };
                              setHeroDraft({ ...heroDraft, facts: next });
                            }}
                            placeholder="Value"
                            className={inputCls}
                          />
                          <input
                            value={fact.label}
                            onChange={(e) => {
                              const next = [...heroDraft.facts];
                              next[idx] = { ...next[idx], label: e.target.value };
                              setHeroDraft({ ...heroDraft, facts: next });
                            }}
                            placeholder="Label"
                            className={inputCls}
                          />
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      disabled={isSaving || !isPhotoUrlValidForSave(heroDraft.heroPhotoUrl)}
                      onClick={() => {
                        const normalized = normalizeSiteContentDocUrls('hero', heroDraft);
                        setHeroDraft(normalized);
                        void runSave(
                          (uid) => updateSiteSection('hero', normalized, uid),
                          'Hero & photo saved live.'
                        );
                      }}
                      className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4 text-[#F7A81B]" />
                      <span>Save Hero &amp; Photo</span>
                    </button>
                  </section>

                  <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                    <h3 className="text-base font-bold text-slate-950">Club Identity, Logo &amp; Social Links</h3>
                    <PhotoField
                      label="Club Logo URL"
                      value={clubDraft.logoUrl}
                      onChange={(val) => setClubDraft({ ...clubDraft, logoUrl: val })}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Club Name</label>
                        <input
                          value={clubDraft.name}
                          onChange={(e) => setClubDraft({ ...clubDraft, name: e.target.value })}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Sponsoring Rotary Club</label>
                        <input
                          value={clubDraft.sponsoredBy}
                          onChange={(e) =>
                            setClubDraft({ ...clubDraft, sponsoredBy: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Club ID</label>
                        <input
                          value={clubDraft.charterNo}
                          onChange={(e) => setClubDraft({ ...clubDraft, charterNo: e.target.value })}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>District</label>
                        <input
                          value={clubDraft.district}
                          onChange={(e) => setClubDraft({ ...clubDraft, district: e.target.value })}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Official Gmail</label>
                        <input
                          value={clubDraft.officialGmail}
                          onChange={(e) =>
                            setClubDraft({ ...clubDraft, officialGmail: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>College Email</label>
                        <input
                          value={clubDraft.contactEmail}
                          onChange={(e) =>
                            setClubDraft({ ...clubDraft, contactEmail: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Instagram URL</label>
                        <input
                          value={clubDraft.instagramUrl}
                          onChange={(e) =>
                            setClubDraft({ ...clubDraft, instagramUrl: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>LinkedIn URL</label>
                        <input
                          value={clubDraft.linkedinUrl}
                          onChange={(e) =>
                            setClubDraft({ ...clubDraft, linkedinUrl: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>YouTube URL</label>
                        <input
                          value={clubDraft.youtubeUrl}
                          onChange={(e) =>
                            setClubDraft({ ...clubDraft, youtubeUrl: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isSaving || !isPhotoUrlValidForSave(clubDraft.logoUrl)}
                      onClick={() => {
                        const normalized = normalizeSiteContentDocUrls('clubInfo', clubDraft);
                        setClubDraft(normalized);
                        void runSave(
                          (uid) => updateSiteSection('clubInfo', normalized, uid),
                          'Club identity & logo saved live.'
                        );
                      }}
                      className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4 text-[#F7A81B]" />
                      <span>Save Club Info</span>
                    </button>
                  </section>

                  <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
                    <h3 className="text-base font-bold text-slate-950">Footer Text</h3>
                    <div>
                      <label className={labelCls}>Footer Description</label>
                      <textarea
                        rows={2}
                        value={footerDraft.description}
                        onChange={(e) =>
                          setFooterDraft({ ...footerDraft, description: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelCls}>Membership Blurb</label>
                        <input
                          value={footerDraft.membershipText}
                          onChange={(e) =>
                            setFooterDraft({ ...footerDraft, membershipText: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Copyright Text</label>
                        <input
                          value={footerDraft.copyrightText}
                          onChange={(e) =>
                            setFooterDraft({ ...footerDraft, copyrightText: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() =>
                        runSave(
                          (uid) => updateSiteSection('footer', footerDraft, uid),
                          'Footer saved live.'
                        )
                      }
                      className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4 text-[#F7A81B]" />
                      <span>Save Footer</span>
                    </button>
                  </section>
                </div>
              )}

              {/* ABOUT US */}
              {activeTab === 'about' && (
                <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-950">About Us Page &amp; Focus Areas</h3>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() =>
                        runSave((uid) => resetSiteSection('about', uid), 'About page reset to default.')
                      }
                      className="text-xs text-slate-600 hover:text-slate-950 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Page Title</label>
                      <input
                        value={aboutDraft.headerTitle}
                        onChange={(e) =>
                          setAboutDraft({ ...aboutDraft, headerTitle: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Section Title</label>
                      <input
                        value={aboutDraft.sectionTitle}
                        onChange={(e) =>
                          setAboutDraft({ ...aboutDraft, sectionTitle: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Header Subtitle</label>
                    <textarea
                      rows={2}
                      value={aboutDraft.headerSubtitle}
                      onChange={(e) =>
                        setAboutDraft({ ...aboutDraft, headerSubtitle: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Opening Paragraph</label>
                    <textarea
                      rows={3}
                      value={aboutDraft.paragraph1}
                      onChange={(e) =>
                        setAboutDraft({ ...aboutDraft, paragraph1: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Our Journey Text</label>
                    <textarea
                      rows={3}
                      value={aboutDraft.journeyText}
                      onChange={(e) =>
                        setAboutDraft({ ...aboutDraft, journeyText: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>Theme Title</label>
                      <input
                        value={aboutDraft.themeTitle}
                        onChange={(e) =>
                          setAboutDraft({ ...aboutDraft, themeTitle: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Theme Headline</label>
                      <input
                        value={aboutDraft.themeHeadline}
                        onChange={(e) =>
                          setAboutDraft({ ...aboutDraft, themeHeadline: e.target.value })
                        }
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Theme Description</label>
                    <textarea
                      rows={3}
                      value={aboutDraft.themePara1}
                      onChange={(e) =>
                        setAboutDraft({ ...aboutDraft, themePara1: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">Focus Areas</h4>
                      <button
                        type="button"
                        onClick={() =>
                          setAboutDraft({
                            ...aboutDraft,
                            focusAreas: [
                              ...aboutDraft.focusAreas,
                              {
                                index: String(aboutDraft.focusAreas.length + 1).padStart(2, '0'),
                                title: 'New Focus Area',
                                description: '',
                              },
                            ],
                          })
                        }
                        className="text-xs font-medium text-[#002855] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Area</span>
                      </button>
                    </div>
                    {aboutDraft.focusAreas.map((area, idx) => (
                      <div key={idx} className="p-3 rounded-md bg-slate-50 border border-slate-200 space-y-2">
                        <div className="flex items-center gap-2">
                          <input
                            value={area.index}
                            onChange={(e) => {
                              const next = [...aboutDraft.focusAreas];
                              next[idx] = { ...next[idx], index: e.target.value };
                              setAboutDraft({ ...aboutDraft, focusAreas: next });
                            }}
                            className="w-14 px-2 py-1.5 text-xs bg-white border border-slate-300 rounded"
                          />
                          <input
                            value={area.title}
                            onChange={(e) => {
                              const next = [...aboutDraft.focusAreas];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setAboutDraft({ ...aboutDraft, focusAreas: next });
                            }}
                            className={inputCls}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = aboutDraft.focusAreas.filter((_, i) => i !== idx);
                              setAboutDraft({ ...aboutDraft, focusAreas: next });
                            }}
                            aria-label="Delete focus area"
                            className="p-2 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={area.description}
                          onChange={(e) => {
                            const next = [...aboutDraft.focusAreas];
                            next[idx] = { ...next[idx], description: e.target.value };
                            setAboutDraft({ ...aboutDraft, focusAreas: next });
                          }}
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() =>
                      runSave(
                        (uid) => updateSiteSection('about', aboutDraft, uid),
                        'About page saved live.'
                      )
                    }
                    className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-[#F7A81B]" />
                    <span>Save About Page</span>
                  </button>
                </div>
              )}

              {/* TEAM & PHOTOS */}
              {activeTab === 'team' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-950">
                      Team Members &amp; Portraits ({boardMembers.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingMember({
                          id: `bm-new-${Date.now().toString(36)}`,
                          name: '',
                          role: '',
                          category: 'Chairs & Directorships',
                          photoUrl: '',
                          department: '',
                          email: '',
                          linkedin: '',
                          bio: '',
                        })
                      }
                      className="bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#F7A81B]" />
                      <span>Add Member</span>
                    </button>
                  </div>

                  {editingMember && (
                    <div className="bg-white border-2 border-[#002855]/30 rounded-lg p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-[#002855]">
                          Editing: {editingMember.name || 'New Member'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingMember(null)}
                          className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                      <PhotoField
                        label="Member Portrait URL"
                        value={editingMember.photoUrl || ''}
                        onChange={(val) => setEditingMember({ ...editingMember, photoUrl: val })}
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Full Name</label>
                          <input
                            value={editingMember.name}
                            onChange={(e) =>
                              setEditingMember({ ...editingMember, name: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Role / Position</label>
                          <input
                            value={editingMember.role}
                            onChange={(e) =>
                              setEditingMember({ ...editingMember, role: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Category</label>
                          <input
                            value={editingMember.category || ''}
                            onChange={(e) =>
                              setEditingMember({ ...editingMember, category: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Department</label>
                          <input
                            value={editingMember.department || ''}
                            onChange={(e) =>
                              setEditingMember({ ...editingMember, department: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Public Email</label>
                          <input
                            value={editingMember.email || ''}
                            onChange={(e) =>
                              setEditingMember({ ...editingMember, email: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>LinkedIn URL</label>
                          <input
                            value={editingMember.linkedin || ''}
                            onChange={(e) =>
                              setEditingMember({ ...editingMember, linkedin: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Bio</label>
                        <textarea
                          rows={2}
                          value={editingMember.bio || ''}
                          onChange={(e) =>
                            setEditingMember({ ...editingMember, bio: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <button
                        type="button"
                        disabled={
                          isSaving ||
                          !editingMember.name.trim() ||
                          !editingMember.role.trim() ||
                          !isPhotoUrlValidForSave(editingMember.photoUrl || '')
                        }
                        onClick={() => {
                          const existingIdx = boardMembers.findIndex(
                            (m) => m.id === editingMember.id
                          );
                          const sortOrder = existingIdx >= 0 ? existingIdx : boardMembers.length;
                          void runSave(async (uid) => {
                            await saveMember(editingMember, sortOrder, uid);
                            setEditingMember(null);
                          }, 'Member saved live.');
                        }}
                        className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Save className="w-4 h-4 text-[#F7A81B]" />
                        <span>Save Member</span>
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {boardMembers.map((member) => (
                      <div
                        key={member.id}
                        className="bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-md bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                            {member.photoUrl ? (
                              <ImageWithFallback
                                src={member.photoUrl}
                                alt={member.name}
                                className="w-full h-full object-cover object-top"
                              />
                            ) : (
                              <ImageIcon className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-sm text-slate-950 truncate">
                              {member.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">{member.role}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingMember({ ...member })}
                            className="text-xs font-medium text-[#002855] hover:bg-slate-100 px-2.5 py-1.5 rounded cursor-pointer"
                          >
                            Edit
                          </button>
                          {confirmDeleteId === member.id ? (
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() =>
                                runSave(async (uid) => {
                                  await deleteMember(member.id, uid);
                                  setConfirmDeleteId(null);
                                  if (editingMember?.id === member.id) setEditingMember(null);
                                }, 'Member deleted.')
                              }
                              className="text-xs font-semibold bg-rose-700 text-white px-2.5 py-1.5 rounded cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(member.id)}
                              aria-label={`Delete ${member.name}`}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* EVENTS & AVENUES */}
              {activeTab === 'events' && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-950">
                        Projects &amp; Event Posters ({events.length})
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingEvent({
                            id: `evt-new-${Date.now().toString(36)}`,
                            title: '',
                            avenue: 'Community Service',
                            date: '',
                            time: '10:00 AM – 01:00 PM',
                            venue: 'SNS College of Technology',
                            isUpcoming: false,
                            isFlagship: true,
                            shortDescription: '',
                            fullDescription: '',
                            posterUrl: '/assets/events/event1.jpg',
                            leads: [],
                            tags: [],
                          })
                        }
                        className="bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#F7A81B]" />
                        <span>Add Event</span>
                      </button>
                    </div>

                    {editingEvent && (
                      <div className="bg-white border-2 border-[#002855]/30 rounded-lg p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-[#002855]">
                            Editing: {editingEvent.title || 'New Event'}
                          </h4>
                          <button
                            type="button"
                            onClick={() => setEditingEvent(null)}
                            className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                        <PhotoField
                          label="Event Poster / Cover Photo URL"
                          value={editingEvent.posterUrl || ''}
                          onChange={(val) => setEditingEvent({ ...editingEvent, posterUrl: val })}
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className={labelCls}>Title</label>
                            <input
                              value={editingEvent.title}
                              onChange={(e) =>
                                setEditingEvent({ ...editingEvent, title: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Avenue</label>
                            <select
                              value={editingEvent.avenue}
                              onChange={(e) =>
                                setEditingEvent({
                                  ...editingEvent,
                                  avenue: e.target.value as AvenueType,
                                })
                              }
                              className={inputCls}
                            >
                              {AVENUE_OPTIONS.map((a) => (
                                <option key={a} value={a}>
                                  {a}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className={labelCls}>Date</label>
                            <input
                              value={editingEvent.date}
                              onChange={(e) =>
                                setEditingEvent({ ...editingEvent, date: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Venue</label>
                            <input
                              value={editingEvent.venue}
                              onChange={(e) =>
                                setEditingEvent({ ...editingEvent, venue: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                        </div>
                        <div>
                          <label className={labelCls}>Short Description</label>
                          <textarea
                            rows={2}
                            value={editingEvent.shortDescription}
                            onChange={(e) =>
                              setEditingEvent({ ...editingEvent, shortDescription: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Full Description</label>
                          <textarea
                            rows={4}
                            value={editingEvent.fullDescription}
                            onChange={(e) =>
                              setEditingEvent({ ...editingEvent, fullDescription: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <button
                          type="button"
                          disabled={
                            isSaving ||
                            !editingEvent.title.trim() ||
                            !isPhotoUrlValidForSave(editingEvent.posterUrl || '')
                          }
                          onClick={() =>
                            runSave(async (uid) => {
                              await saveEvent(editingEvent, uid);
                              setEditingEvent(null);
                            }, 'Event & poster saved live.')
                          }
                          className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Save className="w-4 h-4 text-[#F7A81B]" />
                          <span>Save Event</span>
                        </button>
                      </div>
                    )}

                    <div className="space-y-2.5">
                      {events.map((evt) => (
                        <div
                          key={evt.id}
                          className="bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-14 h-10 rounded bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                              {evt.posterUrl ? (
                                <ImageWithFallback
                                  src={evt.posterUrl}
                                  alt={evt.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <ImageIcon className="w-4 h-4 text-slate-400" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-sm text-slate-950 truncate">
                                {evt.title}
                              </div>
                              <div className="text-xs text-slate-500 truncate">
                                {evt.avenue} &middot; {evt.date}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setEditingEvent({ ...evt })}
                              className="text-xs font-medium text-[#002855] hover:bg-slate-100 px-2.5 py-1.5 rounded cursor-pointer"
                            >
                              Edit
                            </button>
                            {confirmDeleteId === evt.id ? (
                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() =>
                                  runSave(async (uid) => {
                                    await deleteEvent(evt.id, uid);
                                    setConfirmDeleteId(null);
                                  }, 'Event deleted.')
                                }
                                className="text-xs font-semibold bg-rose-700 text-white px-2.5 py-1.5 rounded cursor-pointer"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(evt.id)}
                                aria-label={`Delete ${evt.title}`}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Avenues */}
                  <div className="space-y-4 pt-6 border-t border-slate-200">
                    <h3 className="text-base font-bold text-slate-950">
                      Avenues of Service ({avenues.length})
                    </h3>
                    {editingAvenue && (
                      <div className="bg-white border-2 border-[#002855]/30 rounded-lg p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-[#002855]">
                            Editing Avenue: {editingAvenue.title}
                          </h4>
                          <button
                            type="button"
                            onClick={() => setEditingAvenue(null)}
                            className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className={labelCls}>Title</label>
                            <input
                              value={editingAvenue.title}
                              onChange={(e) =>
                                setEditingAvenue({ ...editingAvenue, title: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Tagline</label>
                            <input
                              value={editingAvenue.tagline}
                              onChange={(e) =>
                                setEditingAvenue({ ...editingAvenue, tagline: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Director Name</label>
                            <input
                              value={editingAvenue.directorName}
                              onChange={(e) =>
                                setEditingAvenue({ ...editingAvenue, directorName: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                          <div>
                            <label className={labelCls}>Chair Name</label>
                            <input
                              value={editingAvenue.chairName || ''}
                              onChange={(e) =>
                                setEditingAvenue({ ...editingAvenue, chairName: e.target.value })
                              }
                              className={inputCls}
                            />
                          </div>
                        </div>
                        <PhotoField
                          label="Director Photo URL"
                          value={editingAvenue.directorPhoto || ''}
                          onChange={(val) =>
                            setEditingAvenue({ ...editingAvenue, directorPhoto: val })
                          }
                        />
                        <PhotoField
                          label="Chair Photo URL"
                          value={editingAvenue.chairPhoto || ''}
                          onChange={(val) =>
                            setEditingAvenue({ ...editingAvenue, chairPhoto: val })
                          }
                        />
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() => {
                            const idx = avenues.findIndex((a) => a.id === editingAvenue.id);
                            void runSave(async (uid) => {
                              await saveAvenue(editingAvenue, idx >= 0 ? idx : 0, uid);
                              setEditingAvenue(null);
                            }, 'Avenue saved live.');
                          }}
                          className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Save className="w-4 h-4 text-[#F7A81B]" />
                          <span>Save Avenue</span>
                        </button>
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {avenues.map((ave) => (
                        <div
                          key={ave.id}
                          className="bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-sm text-slate-950 truncate">
                              {ave.title}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {ave.directorName}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setEditingAvenue({ ...ave })}
                              className="text-xs font-medium text-[#002855] hover:bg-slate-100 px-2.5 py-1.5 rounded cursor-pointer"
                            >
                              Edit
                            </button>
                            {confirmDeleteId === `ave-${ave.id}` ? (
                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() =>
                                  runSave(async (uid) => {
                                    await deleteAvenue(ave.id, uid);
                                    setConfirmDeleteId(null);
                                  }, 'Avenue removed.')
                                }
                                className="text-xs font-semibold bg-rose-700 text-white px-2.5 py-1.5 rounded cursor-pointer"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(`ave-${ave.id}`)}
                                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SCRAPBOOKS */}
              {activeTab === 'scrapbooks' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-950">
                      Scrapbook Editions ({scrapbookEditions.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingScrapbook({
                          id: `sb-new-${Date.now().toString(36)}`,
                          year: '2026–2027',
                          title: 'Official Club Scrap Book 2026–2027',
                          theme: 'ORCA',
                          president: '',
                          secretary: '',
                          description: '',
                          coverImage: '',
                          driveUrl: '',
                          totalProjects: 0,
                          bloodUnitsCollected: 0,
                          citationsCount: 0,
                          spreads: [],
                        })
                      }
                      className="bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#F7A81B]" />
                      <span>Add Edition</span>
                    </button>
                  </div>

                  {editingScrapbook && (
                    <div className="bg-white border-2 border-[#002855]/30 rounded-lg p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-[#002855]">
                          Editing: {editingScrapbook.title || 'New Scrapbook'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingScrapbook(null)}
                          className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                      <PhotoField
                        label="Cover Image URL"
                        value={editingScrapbook.coverImage || ''}
                        onChange={(val) =>
                          setEditingScrapbook({ ...editingScrapbook, coverImage: val })
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Title</label>
                          <input
                            value={editingScrapbook.title}
                            onChange={(e) =>
                              setEditingScrapbook({ ...editingScrapbook, title: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Year</label>
                          <input
                            value={editingScrapbook.year}
                            onChange={(e) =>
                              setEditingScrapbook({ ...editingScrapbook, year: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className={labelCls}>Google Drive Share URL</label>
                          <input
                            value={editingScrapbook.driveUrl || ''}
                            onChange={(e) =>
                              setEditingScrapbook({ ...editingScrapbook, driveUrl: e.target.value })
                            }
                            placeholder="https://drive.google.com/file/d/.../view"
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>President</label>
                          <input
                            value={editingScrapbook.president}
                            onChange={(e) =>
                              setEditingScrapbook({
                                ...editingScrapbook,
                                president: e.target.value,
                              })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Secretary</label>
                          <input
                            value={editingScrapbook.secretary}
                            onChange={(e) =>
                              setEditingScrapbook({
                                ...editingScrapbook,
                                secretary: e.target.value,
                              })
                            }
                            className={inputCls}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Description</label>
                        <textarea
                          rows={2}
                          value={editingScrapbook.description}
                          onChange={(e) =>
                            setEditingScrapbook({
                              ...editingScrapbook,
                              description: e.target.value,
                            })
                          }
                          className={inputCls}
                        />
                      </div>
                      <button
                        type="button"
                        disabled={isSaving || !editingScrapbook.title.trim()}
                        onClick={() =>
                          runSave(async (uid) => {
                            await saveScrapbook(editingScrapbook, uid);
                            setEditingScrapbook(null);
                          }, 'Scrapbook saved live.')
                        }
                        className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Save className="w-4 h-4 text-[#F7A81B]" />
                        <span>Save Scrapbook</span>
                      </button>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {scrapbookEditions.map((sb) => (
                      <div
                        key={sb.id}
                        className="bg-white border border-slate-200 rounded-lg p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-950 truncate">
                            {sb.title}
                          </div>
                          <div className="text-xs text-slate-500">{sb.year}</div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingScrapbook({ ...sb })}
                            className="text-xs font-medium text-[#002855] hover:bg-slate-100 px-2.5 py-1.5 rounded cursor-pointer"
                          >
                            Edit
                          </button>
                          {confirmDeleteId === sb.id ? (
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() =>
                                runSave(async (uid) => {
                                  await deleteScrapbook(sb.id, uid);
                                  setConfirmDeleteId(null);
                                }, 'Scrapbook deleted.')
                              }
                              className="text-xs font-semibold bg-rose-700 text-white px-2.5 py-1.5 rounded cursor-pointer"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(sb.id)}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* HELP & FAQS */}
              {activeTab === 'help' && (
                <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-950">Help Page, Blood Helpline &amp; FAQs</h3>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() =>
                        runSave((uid) => resetSiteSection('help', uid), 'Help page reset to default.')
                      }
                      className="text-xs text-slate-600 hover:text-slate-950 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelCls}>Page Title</label>
                      <input
                        value={helpDraft.headerTitle}
                        onChange={(e) => setHelpDraft({ ...helpDraft, headerTitle: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Blood Chair Name</label>
                      <input
                        value={helpDraft.bloodName}
                        onChange={(e) => setHelpDraft({ ...helpDraft, bloodName: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Blood Helpline Phone</label>
                      <input
                        value={helpDraft.bloodPhone}
                        onChange={(e) => setHelpDraft({ ...helpDraft, bloodPhone: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Blood Helpline Email</label>
                      <input
                        value={helpDraft.bloodEmail}
                        onChange={(e) => setHelpDraft({ ...helpDraft, bloodEmail: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  </div>
                  <PhotoField
                    label="Blood Donor Chair Photo URL"
                    value={helpDraft.bloodPhotoUrl}
                    onChange={(val) => setHelpDraft({ ...helpDraft, bloodPhotoUrl: val })}
                  />

                  <div className="space-y-3 pt-3 border-t border-slate-200">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">
                        FAQs ({helpDraft.faqs.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          setHelpDraft({
                            ...helpDraft,
                            faqs: [
                              ...helpDraft.faqs,
                              {
                                id: `faq-${Date.now().toString(36)}`,
                                category: 'Membership',
                                question: 'New question?',
                                answer: '',
                              },
                            ],
                          })
                        }
                        className="text-xs font-medium text-[#002855] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add FAQ</span>
                      </button>
                    </div>
                    {helpDraft.faqs.map((faq, idx) => (
                      <div key={faq.id || idx} className="p-3 bg-slate-50 border border-slate-200 rounded-md space-y-2">
                        <div className="flex items-center gap-2">
                          <select
                            value={faq.category}
                            onChange={(e) => {
                              const next = [...helpDraft.faqs];
                              next[idx] = {
                                ...next[idx],
                                category: e.target.value as SiteFaqItem['category'],
                              };
                              setHelpDraft({ ...helpDraft, faqs: next });
                            }}
                            className="px-2 py-1.5 text-xs bg-white border border-slate-300 rounded"
                          >
                            {FAQ_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                          <input
                            value={faq.question}
                            onChange={(e) => {
                              const next = [...helpDraft.faqs];
                              next[idx] = { ...next[idx], question: e.target.value };
                              setHelpDraft({ ...helpDraft, faqs: next });
                            }}
                            className={inputCls}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setHelpDraft({
                                ...helpDraft,
                                faqs: helpDraft.faqs.filter((_, i) => i !== idx),
                              })
                            }
                            aria-label="Delete FAQ"
                            className="p-2 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={faq.answer}
                          onChange={(e) => {
                            const next = [...helpDraft.faqs];
                            next[idx] = { ...next[idx], answer: e.target.value };
                            setHelpDraft({ ...helpDraft, faqs: next });
                          }}
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={isSaving || !isPhotoUrlValidForSave(helpDraft.bloodPhotoUrl)}
                    onClick={() => {
                      const normalized = normalizeSiteContentDocUrls('help', helpDraft);
                      setHelpDraft(normalized);
                      void runSave(
                        (uid) => updateSiteSection('help', normalized, uid),
                        'Help page & FAQs saved live.'
                      );
                    }}
                    className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-[#F7A81B]" />
                    <span>Save Help &amp; FAQs</span>
                  </button>
                </div>
              )}

              {/* GALLERY PHOTOS */}
              {activeTab === 'gallery' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-950">
                      Gallery Photos ({galleryPhotos.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingPhoto({
                          id: sanitizeDocId(`photo-${Date.now().toString(36)}`, 'photo'),
                          title: '',
                          category: 'Community',
                          date: '',
                          year: '2026',
                          caption: '',
                          photographer: 'RCSNSCT Media',
                          imageUrl: '',
                          location: 'Coimbatore',
                        })
                      }
                      className="bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium px-3.5 py-2 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#F7A81B]" />
                      <span>Add Photo</span>
                    </button>
                  </div>

                  {editingPhoto && (
                    <div className="bg-white border-2 border-[#002855]/30 rounded-lg p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-[#002855]">
                          Editing: {editingPhoto.title || 'New Photo'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setEditingPhoto(null)}
                          className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                      <PhotoField
                        label="Photo Image URL"
                        value={editingPhoto.imageUrl}
                        onChange={(val) => setEditingPhoto({ ...editingPhoto, imageUrl: val })}
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Title</label>
                          <input
                            value={editingPhoto.title}
                            onChange={(e) =>
                              setEditingPhoto({ ...editingPhoto, title: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Category</label>
                          <select
                            value={editingPhoto.category}
                            onChange={(e) =>
                              setEditingPhoto({
                                ...editingPhoto,
                                category: e.target.value as GalleryPhoto['category'],
                              })
                            }
                            className={inputCls}
                          >
                            {GALLERY_CATEGORIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className={labelCls}>Location</label>
                          <input
                            value={editingPhoto.location}
                            onChange={(e) =>
                              setEditingPhoto({ ...editingPhoto, location: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className={labelCls}>Date</label>
                          <input
                            value={editingPhoto.date}
                            onChange={(e) =>
                              setEditingPhoto({ ...editingPhoto, date: e.target.value })
                            }
                            className={inputCls}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={labelCls}>Caption</label>
                        <input
                          value={editingPhoto.caption}
                          onChange={(e) =>
                            setEditingPhoto({ ...editingPhoto, caption: e.target.value })
                          }
                          className={inputCls}
                        />
                      </div>
                      <button
                        type="button"
                        disabled={
                          isSaving ||
                          !editingPhoto.title.trim() ||
                          !editingPhoto.imageUrl.trim() ||
                          !isPhotoUrlValidForSave(editingPhoto.imageUrl)
                        }
                        onClick={() => {
                          const idx = galleryPhotos.findIndex((p) => p.id === editingPhoto.id);
                          void runSave(async (uid) => {
                            await saveGalleryPhoto(
                              editingPhoto,
                              idx >= 0 ? idx : galleryPhotos.length,
                              uid
                            );
                            setEditingPhoto(null);
                          }, 'Gallery photo saved live.');
                        }}
                        className="bg-[#002855] hover:bg-[#001d3d] disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-md inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Save className="w-4 h-4 text-[#F7A81B]" />
                        <span>Save Photo</span>
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {galleryPhotos.map((photo) => (
                      <div
                        key={photo.id}
                        className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[16/10] bg-slate-100">
                          <ImageWithFallback
                            src={photo.imageUrl}
                            alt={photo.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-semibold text-xs text-slate-950 truncate">
                              {photo.title}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {photo.category}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => setEditingPhoto({ ...photo })}
                              className="text-xs font-medium text-[#002855] hover:bg-slate-100 px-2 py-1 rounded cursor-pointer"
                            >
                              Edit
                            </button>
                            {confirmDeleteId === `gal-${photo.id}` ? (
                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() =>
                                  runSave(async (uid) => {
                                    await deleteGalleryPhoto(photo.id, uid);
                                    setConfirmDeleteId(null);
                                  }, 'Photo deleted.')
                                }
                                className="text-xs font-semibold bg-rose-700 text-white px-2 py-1 rounded cursor-pointer"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(`gal-${photo.id}`)}
                                className="p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DELETED / HIDDEN ITEMS */}
              {activeTab === 'hidden' && (
                <div className="space-y-4">
                  <h3 className="text-base font-bold text-slate-950">Deleted Items</h3>
                  {hiddenCounts === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-sm text-slate-500">
                      No items are currently deleted.
                    </div>
                  ) : (
                    (['members', 'events', 'scrapbooks', 'avenues', 'gallery'] as (keyof SiteHiddenIds)[]).map(
                      (kind) => {
                        const ids = siteContent.hidden[kind];
                        if (ids.length === 0) return null;
                        return (
                          <div key={kind} className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                              {kind} ({ids.length})
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {ids.map((id) => (
                                <div
                                  key={id}
                                  className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-md text-xs"
                                >
                                  <span className="font-mono-code text-slate-700">{id}</span>
                                  <button
                                    type="button"
                                    disabled={isSaving}
                                    onClick={() =>
                                      runSave(
                                        (uid) => restoreHiddenItem(kind, id, uid),
                                        `Restored ${id}.`
                                      )
                                    }
                                    className="text-[#002855] font-semibold hover:underline cursor-pointer"
                                  >
                                    Restore
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      }
                    )
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
