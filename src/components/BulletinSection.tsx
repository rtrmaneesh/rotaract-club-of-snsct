import { useState } from 'react';
import { BULLETINS } from '../data/clubData';
import { BulletinIssue } from '../types';
import ImageWithFallback from './ImageWithFallback';
import { Download, Eye, X, BookOpen } from 'lucide-react';

export default function BulletinSection() {
  const [readingIssue, setReadingIssue] = useState<BulletinIssue | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownload = (issue: BulletinIssue) => {
    setDownloadedId(issue.id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <section id="bulletin" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold text-[#002855] uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#002855]"></span>
              <span>Club Publications &amp; Editorial</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              &ldquo;The Orca Ripple&rdquo; Official Bulletin
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl font-normal">
              Published bimonthly by our Editorial &amp; Public Relations team. Read project retrospectives, 
              student essays, member poetry, and secretarial audit reports.
            </p>
          </div>

          <div className="text-xs text-slate-700 bg-white border border-slate-200 px-3.5 py-1.5 rounded-lg self-start md:self-auto font-medium shadow-2xs">
            Editor: <strong>Rtr. Pooja Hegde</strong> (PR Director)
          </div>
        </div>

        {/* Bulletins Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BULLETINS.map((issue, idx) => (
            <div
              key={`bulletin-${issue.id || idx}-${idx}`}
              id={`bulletin-card-${issue.id}`}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#002855] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Cover Image */}
                <div className="relative h-48 bg-[#002855] overflow-hidden">
                  <ImageWithFallback
                    src={issue.coverImage}
                    alt={issue.title}
                    className="w-full h-full object-cover opacity-90 hover:scale-104 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#002855] text-white text-[10px] font-black px-2.5 py-0.5 rounded-md border border-white/20">
                    {issue.issueNo}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 text-[#002855] text-[10px] font-mono-code px-2.5 py-0.5 rounded-md border border-slate-200 font-bold">
                    {issue.month} {issue.year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-3">
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-950 leading-snug">
                    {issue.title}
                  </h3>
                  
                  <div className="text-xs text-slate-600 space-y-2">
                    <p className="line-clamp-2 leading-relaxed">
                      {issue.editorNote}
                    </p>
                    <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-800 font-medium">
                      <span className="font-bold text-slate-950">Cover Story:</span> {issue.featuredArticle}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 sm:px-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  id={`read-bulletin-${issue.id}`}
                  onClick={() => setReadingIssue(issue)}
                  className="font-bold text-[#002855] hover:text-blue-800 flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#002855]" />
                  <span>Preview Dispatch</span>
                </button>

                <button
                  id={`download-bulletin-${issue.id}`}
                  onClick={() => handleDownload(issue)}
                  className="text-slate-700 hover:text-slate-950 flex items-center gap-1.5 font-bold bg-white hover:bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer transition-colors shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadedId === issue.id ? 'Downloaded ✓' : issue.fileSize}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Read / Preview Modal */}
        {readingIssue && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 space-y-4 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-[#002855] uppercase tracking-widest">
                    {readingIssue.issueNo} • {readingIssue.month} {readingIssue.year}
                  </span>
                  <h3 className="font-extrabold text-lg text-slate-950 leading-tight mt-0.5">
                    {readingIssue.title}
                  </h3>
                </div>
                <button
                  onClick={() => setReadingIssue(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 max-h-60 overflow-y-auto">
                <h4 className="font-bold text-sm text-slate-950">Editor&apos;s Dispatch</h4>
                <p>{readingIssue.editorNote}</p>
                <h4 className="font-bold text-sm text-slate-950 pt-2">Featured Story Excerpt</h4>
                <p>
                  &ldquo;In our recent field expedition for <em>{readingIssue.featuredArticle}</em>, our student volunteers 
                  discovered that youth energy combined with structured planning creates genuine ripples across community wards. 
                  Every member contributed something lasting.&rdquo;
                </p>
                <div className="pt-2 text-slate-500 font-mono-code text-[10px]">
                  Document Size: {readingIssue.fileSize} • {readingIssue.pages} Pages • Rotaract Club of SNS College of Technology
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setReadingIssue(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
                >
                  Close Reader
                </button>
                <button
                  onClick={() => {
                    handleDownload(readingIssue);
                    setReadingIssue(null);
                  }}
                  className="px-4 py-2 text-xs font-bold bg-[#002855] text-white rounded-xl hover:bg-blue-900 flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#F7A81B]" />
                  <span>Download Full PDF ({readingIssue.fileSize})</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
