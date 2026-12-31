import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header, { NavView } from './components/Header';
import Footer from './components/Footer';
import JoinModal from './components/JoinModal';
import ContentManagerModal from './components/ContentManagerModal';
import CinematicProgressBar from './components/CinematicProgressBar';
import OrcaDivingLoader from './components/OrcaDivingLoader';
import { useClubData } from './context/ClubDataContext';
import { Lock, Pencil } from 'lucide-react';

import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import TeamView from './views/TeamView';
import PortfolioView from './views/PortfolioView';
import ScrapBooksView from './views/ScrapBooksView';
import HelpView from './views/HelpView';

const VIEW_ORDER: NavView[] = ['home', 'about', 'team', 'portfolio', 'scrapbooks', 'help'];

export default function App() {
  const { isEditorUnlocked, openManager, lockEditor } = useClubData();
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [showOrcaLoader, setShowOrcaLoader] = useState(true);
  const [selectedPortfolioAvenue, setSelectedPortfolioAvenue] = useState<string | null>(null);

  const getInitialView = (): NavView => {
    try {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (VIEW_ORDER.includes(hash as NavView)) {
        return hash as NavView;
      }
    } catch {
      // ignore fallback
    }
    return 'home';
  };

  const [currentView, setCurrentView] = useState<NavView>(getInitialView);
  const [isNavigating, setIsNavigating] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressTimerRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const triggerProgressAnimation = () => {
    progressTimerRef.current.forEach(clearTimeout);
    progressTimerRef.current = [];

    setIsNavigating(true);
    setProgress(35);

    const t1 = setTimeout(() => setProgress(82), 80);
    const t2 = setTimeout(() => setProgress(100), 180);
    const t3 = setTimeout(() => {
      setIsNavigating(false);
      setProgress(0);
    }, 340);

    progressTimerRef.current = [t1, t2, t3];
  };

  useEffect(() => {
    return () => {
      progressTimerRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleNavigate = (nextView: NavView, avenue?: string) => {
    if (avenue) {
      setSelectedPortfolioAvenue(avenue);
    } else if (nextView !== 'portfolio') {
      setSelectedPortfolioAvenue(null);
    }

    if (nextView === currentView && !avenue) return;

    triggerProgressAnimation();
    setCurrentView(nextView);

    try {
      window.history.pushState(null, '', nextView === 'home' ? '#home' : `#${nextView}`);
    } catch {
      window.location.hash = nextView;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const targetView: NavView = VIEW_ORDER.includes(hash as NavView) ? (hash as NavView) : 'home';

      if (targetView !== currentView) {
        triggerProgressAnimation();
        setCurrentView(targetView);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentView]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-slate-900 selection:bg-[#002855] selection:text-white overflow-x-clip">
      {/* Minimalistic ORCA Loading Screen */}
      {showOrcaLoader && (
        <OrcaDivingLoader onComplete={() => setShowOrcaLoader(false)} />
      )}

      {/* Slim Top Navigation Progress Indicator */}
      <CinematicProgressBar isNavigating={isNavigating} progress={progress} />

      {/* Persistent 3-Zone Navigation Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenJoin={() => setJoinModalOpen(true)}
      />

      {/* Main Content Container */}
      <main className="flex-1 w-full">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {currentView === 'home' && (
              <HomeView
                onOpenJoin={() => setJoinModalOpen(true)}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'about' && (
              <AboutView onOpenJoin={() => setJoinModalOpen(true)} />
            )}

            {currentView === 'team' && (
              <TeamView onOpenJoin={() => setJoinModalOpen(true)} />
            )}

            {currentView === 'portfolio' && (
              <PortfolioView
                onOpenJoin={() => setJoinModalOpen(true)}
                initialAvenue={selectedPortfolioAvenue}
              />
            )}

            {currentView === 'scrapbooks' && (
              <ScrapBooksView onOpenJoin={() => setJoinModalOpen(true)} />
            )}

            {currentView === 'help' && (
              <HelpView onOpenJoin={() => setJoinModalOpen(true)} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quiet Institutional Footer */}
      <Footer
        onOpenJoin={() => setJoinModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Membership Intake Modal */}
      <JoinModal
        isOpen={joinModalOpen}
        onClose={() => setJoinModalOpen(false)}
      />

      {/* Secret-Code Content & Photo Manager */}
      <ContentManagerModal />

      {/* Floating Toolbar (strictly visible only while secret-code editor is unlocked) */}
      {isEditorUnlocked && (
        <div
          id="editor-unlocked-toolbar"
          className="fixed bottom-4 left-4 z-40 bg-[#002855] text-white border border-white/15 rounded-lg shadow-lg px-3 py-2 flex items-center gap-2.5 text-xs"
        >
          <button
            type="button"
            onClick={() => openManager('hero')}
            className="inline-flex items-center gap-1.5 font-medium hover:text-[#F7A81B] transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#F7A81B]" />
            <span>Edit Content</span>
          </button>
          <span className="h-3.5 w-px bg-white/25" />
          <button
            type="button"
            onClick={lockEditor}
            className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      )}
    </div>
  );
}
