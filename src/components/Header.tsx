import { useState, useRef, useEffect } from 'react';
import { CLUB_INFO } from '../data/clubData';
import ImageWithFallback from './ImageWithFallback';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  HeartHandshake,
  Users,
  Briefcase,
  Globe2,
  Target,
} from 'lucide-react';

export type NavView = 'home' | 'about' | 'team' | 'portfolio' | 'scrapbooks' | 'help';

export const PORTFOLIO_AVENUES = [
  { id: 'Community Service', name: 'Community Service', icon: HeartHandshake, desc: 'Grassroots aid, blood donation & health drives' },
  { id: 'Club Service', name: 'Club Service', icon: Users, desc: 'Fellowship, sports league & internal growth' },
  { id: 'Professional Service', name: 'Professional Service', icon: Briefcase, desc: 'Career workshops, mock rounds & mentorship' },
  { id: 'International Service', name: 'International Service', icon: Globe2, desc: 'Twin club accords & cross-border exchange' },
  { id: 'DPP', name: 'District Projects', icon: Target, desc: 'District 3206 priority thrusts & missions' },
];

interface HeaderProps {
  currentView: NavView;
  onNavigate: (view: NavView, avenue?: string) => void;
  onOpenJoin: () => void;
}

export default function Header({ currentView, onNavigate, onOpenJoin }: HeaderProps) {
  const clubInfo = CLUB_INFO;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioDropdownOpen, setPortfolioDropdownOpen] = useState(false);
  const [mobilePortfolioExpanded, setMobilePortfolioExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setPortfolioDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (view: NavView, avenue?: string) => {
    onNavigate(view, avenue);
    setPortfolioDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    `relative h-16 inline-flex items-center px-1 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
      active
        ? 'text-[#002855] font-semibold'
        : 'text-slate-600 hover:text-slate-950'
    }`;

  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 group focus:outline-hidden cursor-pointer shrink-0 whitespace-nowrap"
            id="header-logo-btn"
          >
            <ImageWithFallback
              src={clubInfo.logoUrl || '/assets/logo.png'}
              fallbackSrc="/assets/logo.png"
              alt="Rotaract Club of SNS College of Technology"
              className="h-8 w-auto object-contain shrink-0"
            />
            <span className="font-bold text-[15px] sm:text-base text-slate-950 tracking-tight whitespace-nowrap group-hover:text-[#002855] transition-colors">
              Rotaract SNSCT
            </span>
          </button>

          {/* Zone 2: 6 Concise Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            <button
              id="nav-home"
              type="button"
              onClick={() => handleNavClick('home')}
              className={navLinkClass(currentView === 'home')}
            >
              <span>Home</span>
              {currentView === 'home' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
              )}
            </button>

            <button
              id="nav-about"
              type="button"
              onClick={() => handleNavClick('about')}
              className={navLinkClass(currentView === 'about')}
            >
              <span>About</span>
              {currentView === 'about' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
              )}
            </button>

            <button
              id="nav-team"
              type="button"
              onClick={() => handleNavClick('team')}
              className={navLinkClass(currentView === 'team')}
            >
              <span>Team</span>
              {currentView === 'team' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
              )}
            </button>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setPortfolioDropdownOpen(true)}
              onMouseLeave={() => setPortfolioDropdownOpen(false)}
            >
              <button
                id="nav-portfolio"
                type="button"
                onClick={() => handleNavClick('portfolio')}
                className={`${navLinkClass(currentView === 'portfolio')} gap-1`}
              >
                <span>Projects</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    portfolioDropdownOpen ? 'rotate-180 text-[#002855]' : 'text-slate-400'
                  }`}
                />
                {currentView === 'portfolio' && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
                )}
              </button>

              {portfolioDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-1 w-64 z-50">
                  <div className="bg-white border border-slate-200 shadow-lg py-1.5 rounded-lg">
                    {PORTFOLIO_AVENUES.map((ave, idx) => {
                      const AveIcon = ave.icon;
                      return (
                        <button
                          key={`header-desktop-${ave.id}-${idx}`}
                          id={`dropdown-portfolio-${ave.id.toLowerCase().replace(/\s+/g, '-')}`}
                          type="button"
                          onClick={() => handleNavClick('portfolio', ave.id)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                        >
                          <AveIcon className="w-4 h-4 text-[#002855] shrink-0" />
                          <span className="text-sm font-medium text-slate-800">{ave.name}</span>
                        </button>
                      );
                    })}
                    <div className="mt-1 pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => handleNavClick('portfolio', 'All')}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-[#002855] hover:bg-slate-50 cursor-pointer"
                      >
                        View all projects &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              id="nav-scrapbooks"
              type="button"
              onClick={() => handleNavClick('scrapbooks')}
              className={navLinkClass(currentView === 'scrapbooks')}
            >
              <span>Scrapbooks</span>
              {currentView === 'scrapbooks' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
              )}
            </button>

            <button
              id="nav-help"
              type="button"
              onClick={() => handleNavClick('help')}
              className={navLinkClass(currentView === 'help')}
            >
              <span>Help</span>
              {currentView === 'help' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#002855]" />
              )}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              id="header-join-btn"
              type="button"
              onClick={onOpenJoin}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#002855] hover:bg-[#001d3d] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Join Us</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#F7A81B]" />
            </button>

            <button
              id="mobile-join-shortcut"
              type="button"
              onClick={onOpenJoin}
              className="sm:hidden bg-[#002855] text-white text-xs font-semibold px-3 py-1.5 rounded-md cursor-pointer whitespace-nowrap"
            >
              Join Us
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 -mr-2 text-slate-800 hover:text-[#002855] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[82vh] overflow-y-auto"
        >
          <div className="divide-y divide-slate-100">
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'team', label: 'Team' },
              ] as { id: NavView; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full py-3.5 text-left text-base font-medium flex items-center justify-between cursor-pointer ${
                  currentView === item.id ? 'text-[#002855] font-semibold' : 'text-slate-700'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}

            <div className="py-1">
              <button
                id="mobile-nav-portfolio-main"
                type="button"
                onClick={() => setMobilePortfolioExpanded(!mobilePortfolioExpanded)}
                className={`w-full py-2.5 text-left text-base font-medium flex items-center justify-between cursor-pointer ${
                  currentView === 'portfolio' ? 'text-[#002855] font-semibold' : 'text-slate-700'
                }`}
              >
                <span>Projects</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    mobilePortfolioExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobilePortfolioExpanded && (
                <div className="pl-3 pb-2 space-y-1">
                  <button
                    type="button"
                    onClick={() => handleNavClick('portfolio', 'All')}
                    className="w-full text-left py-2 text-sm font-medium text-[#002855] cursor-pointer"
                  >
                    All Projects Overview
                  </button>
                  {PORTFOLIO_AVENUES.map((ave) => (
                    <button
                      key={`header-mobile-${ave.id}`}
                      type="button"
                      onClick={() => handleNavClick('portfolio', ave.id)}
                      className="w-full text-left py-2 text-sm text-slate-600 hover:text-slate-950 cursor-pointer"
                    >
                      {ave.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              id="mobile-nav-scrapbooks"
              type="button"
              onClick={() => handleNavClick('scrapbooks')}
              className={`w-full py-3.5 text-left text-base font-medium cursor-pointer ${
                currentView === 'scrapbooks' ? 'text-[#002855] font-semibold' : 'text-slate-700'
              }`}
            >
              Scrapbooks
            </button>

            <button
              id="mobile-nav-help"
              type="button"
              onClick={() => handleNavClick('help')}
              className={`w-full py-3.5 text-left text-base font-medium cursor-pointer ${
                currentView === 'help' ? 'text-[#002855] font-semibold' : 'text-slate-700'
              }`}
            >
              Help &amp; Blood Helpline
            </button>
          </div>

          <div className="pt-4 mt-2 border-t border-slate-200 space-y-3">
            <button
              id="mobile-nav-join-btn"
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenJoin();
              }}
              className="w-full bg-[#002855] hover:bg-[#001d3d] text-white py-3 rounded-md font-medium text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Join Rotaract SNSCT</span>
              <ArrowUpRight className="w-4 h-4 text-[#F7A81B]" />
            </button>
            <p className="text-center text-xs text-slate-500">
              Club ID: {clubInfo.charterNo} &middot; {clubInfo.district}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
