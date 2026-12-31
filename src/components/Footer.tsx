import { useState, MouseEvent } from 'react';
import { useClubData } from '../context/ClubDataContext';
import ImageWithFallback from './ImageWithFallback';
import { Instagram, Linkedin, Youtube, Mail, ArrowUp, Check, Copy, ExternalLink, X, MailCheck, Lock } from 'lucide-react';
import { NavView, PORTFOLIO_AVENUES } from './Header';

interface FooterProps {
  onOpenJoin: () => void;
  onNavigate?: (view: NavView, avenue?: string) => void;
}

export default function Footer({ onOpenJoin, onNavigate }: FooterProps) {
  const { clubInfo, siteContent, isEditorUnlocked, openManager } = useClubData();
  const footer = siteContent.footer;
  const officialGmail = siteContent.clubInfo.officialGmail || 'rotaractclubofsnsct@gmail.com';
  const collegeEmail = clubInfo.contactEmail || 'rotaract@snsct.edu.in';

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [copiedType, setCopiedType] = useState<'gmail' | 'college' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (view: NavView, avenue?: string) => {
    if (onNavigate) onNavigate(view, avenue);
  };

  const copyToClipboard = (text: string, type: 'gmail' | 'college') => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }

    setCopiedType(type);
    setToastMessage(`Copied ${text}`);
    setTimeout(() => setCopiedType(null), 2200);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleEmailButtonClick = (e: MouseEvent) => {
    e.preventDefault();
    copyToClipboard(officialGmail, 'gmail');
    setIsEmailModalOpen(true);
  };

  return (
    <footer id="main-footer" className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-md border border-slate-700 shadow-lg flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">

          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-white rounded-md p-1.5 flex items-center justify-center shrink-0">
                <ImageWithFallback
                  src={clubInfo.logoUrl || '/assets/logo.png'}
                  fallbackSrc="/assets/logo.png"
                  alt="Rotaract Club Official Logo"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-white leading-tight">
                  {clubInfo.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Parented by {clubInfo.sponsoredBy}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {footer.description}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={clubInfo.socials?.instagram || 'https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D'}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-md border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={clubInfo.socials?.linkedin || 'https://www.linkedin.com/company/rotaract-club-of-snsct/'}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-md border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={clubInfo.socials?.youtube || 'https://youtube.com/@rotaractclubofsnsct?si=AmDNgairW6EQC6Bw'}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-md border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${officialGmail}`}
                onClick={handleEmailButtonClick}
                aria-label="Copy Official Gmail ID"
                className="w-9 h-9 rounded-md border border-slate-700 hover:border-slate-500 text-[#F7A81B] hover:text-amber-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {footer.exploreHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                { label: 'Home', view: 'home' as NavView },
                { label: 'About Us', view: 'about' as NavView },
                { label: 'Team', view: 'team' as NavView },
                { label: 'Scrapbooks', view: 'scrapbooks' as NavView },
                { label: 'Help & Helpline', view: 'help' as NavView },
              ].map((item) => (
                <li key={item.view}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.view)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Avenues */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {footer.projectsHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {PORTFOLIO_AVENUES.map((ave) => (
                <li key={`footer-ave-${ave.id}`}>
                  <button
                    type="button"
                    onClick={() => handleNav('portfolio', ave.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {ave.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Join */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {footer.membershipHeading}
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              {footer.membershipText}
            </p>
            <button
              type="button"
              onClick={onOpenJoin}
              className="w-full bg-[#F7A81B] hover:bg-amber-400 text-[#0F172A] font-semibold py-2.5 px-4 rounded-md text-sm transition-colors cursor-pointer"
            >
              {footer.membershipCta}
            </button>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} {footer.copyrightText}</p>
          <div className="flex items-center gap-5">
            <button
              id="open-content-manager-btn"
              type="button"
              onClick={() => openManager('hero')}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#F7A81B]" />
              <span>{isEditorUnlocked ? 'Edit Site Content' : 'Manage Content'}</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Email Modal */}
      {isEmailModalOpen && (
        <div
          id="gmail-contact-modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsEmailModalOpen(false);
          }}
        >
          <div
            id="gmail-contact-modal"
            className="bg-white text-slate-900 rounded-xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-5 relative"
          >
            <button
              id="close-gmail-modal-btn"
              type="button"
              onClick={() => setIsEmailModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-800 cursor-pointer"
              aria-label="Close popup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-md bg-slate-100 text-[#002855] flex items-center justify-center shrink-0">
                <MailCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">Official Club Email</h3>
                <p className="text-xs text-emerald-700 font-medium mt-0.5">
                  Primary Gmail copied to clipboard
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="border border-slate-200 rounded-lg p-3 space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Primary Gmail
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs sm:text-sm text-slate-900 truncate select-all">
                    {officialGmail}
                  </span>
                  <button
                    id="copy-gmail-btn"
                    type="button"
                    onClick={() => copyToClipboard(officialGmail, 'gmail')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#002855] text-white hover:bg-[#001d3d] cursor-pointer shrink-0"
                  >
                    {copiedType === 'gmail' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedType === 'gmail' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg p-3 space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  College Email
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs sm:text-sm text-slate-900 truncate select-all">
                    {collegeEmail}
                  </span>
                  <button
                    id="copy-college-email-btn"
                    type="button"
                    onClick={() => copyToClipboard(collegeEmail, 'college')}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 text-slate-800 hover:bg-slate-200 cursor-pointer shrink-0"
                  >
                    {copiedType === 'college' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedType === 'college' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                id="open-gmail-web-btn"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${officialGmail}&su=Inquiry%20to%20Rotaract%20Club%20of%20SNSCT`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-[#002855] hover:bg-[#001d3d] text-white py-2.5 px-3 rounded-md text-xs font-medium transition-colors"
              >
                <span>Open Gmail</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                id="open-mail-client-btn"
                href={`mailto:${officialGmail}?subject=Inquiry%20to%20Rotaract%20Club%20of%20SNSCT`}
                className="inline-flex items-center justify-center gap-1.5 border border-slate-300 hover:bg-slate-50 text-slate-800 py-2.5 px-3 rounded-md text-xs font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Mail App</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
