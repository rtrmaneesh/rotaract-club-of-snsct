import { useState, useEffect, useRef } from 'react';
import { useClubData } from '../context/ClubDataContext';
import { ScrapbookEdition } from '../types';
import {
  BookOpen,
  Download,
  Maximize2,
  Minimize2,
  ExternalLink,
  CheckCircle2,
  RefreshCw,
  Share2,
  ArrowRight,
  Pencil,
} from 'lucide-react';

interface ScrapBooksViewProps {
  onOpenJoin: () => void;
}

export default function ScrapBooksView({ onOpenJoin }: ScrapBooksViewProps) {
  const { scrapbookEditions, isLoading, refreshData, isEditorUnlocked, openManager } = useClubData();
  const [selectedEditionIndex, setSelectedEditionIndex] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const safeIndex = selectedEditionIndex < scrapbookEditions.length ? selectedEditionIndex : 0;
  const currentEdition: ScrapbookEdition = scrapbookEditions[safeIndex] || scrapbookEditions[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        handleExitFullscreen();
      }
    };

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isFullscreen]);

  useEffect(() => {
    document.body.style.overflow = isFullscreen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const handleToggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        }
      } catch {
        // Overlay fullscreen fallback already active
      }
    } else {
      handleExitFullscreen();
    }
  };

  const handleExitFullscreen = async () => {
    setIsFullscreen(false);
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    try {
      await refreshData();
    } finally {
      setTimeout(() => setIsSyncing(false), 600);
    }
  };

  const handleCopyShare = () => {
    const url = currentEdition?.driveUrl || window.location.href;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Annual Digital Archives
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight">
              Scrap Books
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Browse official annual dossiers documenting our projects, milestones, and fellowship across past tenures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>Official Archive Synced</span>
            </span>
            {isEditorUnlocked && (
              <button
                type="button"
                onClick={() => openManager('scrapbooks', currentEdition?.id || null)}
                className="inline-flex items-center gap-1.5 bg-[#002855] text-white font-medium px-3 py-1.5 rounded-md hover:bg-[#001d3d] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 text-[#F7A81B]" />
                <span>Manage</span>
              </button>
            )}
            <button
              id="refresh-scrapbook-sheet-btn"
              type="button"
              onClick={handleManualSync}
              disabled={isSyncing || isLoading}
              className="inline-flex items-center gap-1.5 border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-medium px-3 py-1.5 rounded-md transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing || isLoading ? 'animate-spin' : ''}`} />
              <span>{isSyncing || isLoading ? 'Syncing' : 'Sync'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">

        {/* Main Reader Container */}
        <div
          ref={containerRef}
          id="scrapbook-main-reader-container"
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 w-screen h-screen bg-slate-950 text-white flex flex-col overflow-hidden'
              : 'bg-white border border-slate-200 rounded-xl overflow-hidden'
          }
        >
          {/* Reader Toolbar */}
          <div
            className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b shrink-0 ${
              isFullscreen ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-0.5 min-w-0">
              <p className={`text-xs font-medium ${isFullscreen ? 'text-slate-400' : 'text-slate-500'}`}>
                Tenure {currentEdition?.year}
                {isFullscreen && ' · Press Esc to exit fullscreen'}
              </p>
              <h2 className={`text-lg sm:text-xl font-bold truncate ${isFullscreen ? 'text-white' : 'text-slate-950'}`}>
                {currentEdition?.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Edition Switcher */}
              <div
                className={`inline-flex items-center border rounded-md overflow-hidden ${
                  isFullscreen ? 'border-slate-700' : 'border-slate-300'
                }`}
              >
                {scrapbookEditions.map((doc, idx) => {
                  const isActive = safeIndex === idx;
                  return (
                    <button
                      key={`scrapbook-doc-${doc.id || doc.year}-${idx}`}
                      id={`select-scrapbook-doc-${doc.id || idx}`}
                      type="button"
                      onClick={() => setSelectedEditionIndex(idx)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#002855] text-white'
                          : isFullscreen
                          ? 'text-slate-300 hover:bg-slate-800'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {doc.year}
                    </button>
                  );
                })}
              </div>

              {currentEdition?.driveUrl && (
                <a
                  id="open-drive-link-btn"
                  href={currentEdition.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-colors ${
                    isFullscreen
                      ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open</span>
                </a>
              )}

              {currentEdition?.downloadUrl && (
                <a
                  id="download-scrapbook-direct-btn"
                  href={currentEdition.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-colors ${
                    isFullscreen
                      ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">PDF</span>
                </a>
              )}

              {!isFullscreen && (
                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
                </button>
              )}

              <button
                id="toggle-scrapbook-fullscreen-btn"
                type="button"
                onClick={handleToggleFullscreen}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#002855] hover:bg-[#001d3d] text-white text-xs font-medium transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>Exit</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Fullscreen</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Embedded Document Frame */}
          <div
            className={
              isFullscreen
                ? 'flex-1 w-full min-h-0 bg-slate-950'
                : 'w-full h-[620px] sm:h-[740px] bg-slate-100'
            }
          >
            {currentEdition?.embedUrl ? (
              <iframe
                src={currentEdition.embedUrl}
                title={`${currentEdition.year} Scrap Book Document`}
                className="w-full h-full border-0"
                allow="autoplay; encrypted-media; fullscreen; clipboard-write; web-share"
                allowFullScreen={true}
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
                <BookOpen className="w-10 h-10 text-slate-400" />
                <p className="text-sm font-medium">
                  {scrapbookEditions.length === 0
                    ? 'No scrapbook editions are currently published.'
                    : 'No preview link configured for this edition.'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quiet CTA */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-950">Help shape the next edition.</h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Join us for our upcoming projects and tenure 2026&ndash;27 initiatives.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenJoin}
            className="self-start sm:self-auto bg-[#002855] hover:bg-[#001d3d] text-white text-sm font-medium px-5 py-2.5 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Join Us</span>
            <ArrowRight className="w-4 h-4 text-[#F7A81B]" />
          </button>
        </div>

      </div>
    </div>
  );
}
