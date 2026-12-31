import { ArrowRight } from 'lucide-react';
import { useClubData } from '../context/ClubDataContext';

interface PresidentMessageProps {
  onOpenJoin?: () => void;
}

export default function PresidentMessage({ onOpenJoin }: PresidentMessageProps) {
  const { siteContent } = useClubData();
  const about = siteContent.about;
  const focusAreas = about.focusAreas || [];

  return (
    <section id="presidents-desk" className="bg-[#FAFAF8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16 sm:space-y-20">

        {/* Main About Us Essay */}
        <div className="space-y-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#002855]">
            {about.sectionEyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            {about.sectionTitle}
          </h2>

          <div className="space-y-5 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
            {about.paragraph1 && <p>{about.paragraph1}</p>}
            {(about.paragraph2Prefix || about.paragraph2Highlight || about.paragraph2Suffix) && (
              <p>
                {about.paragraph2Prefix}{' '}
                <strong className="text-slate-950 font-semibold">
                  {about.paragraph2Highlight}
                </strong>
                {about.paragraph2Suffix}
              </p>
            )}
            {(about.paragraph3Prefix || about.paragraph3Highlight || about.paragraph3Suffix) && (
              <p>
                {about.paragraph3Prefix}{' '}
                <strong className="text-slate-950 font-semibold">
                  {about.paragraph3Highlight}
                </strong>{' '}
                {about.paragraph3Suffix}
              </p>
            )}
          </div>
        </div>

        {/* Five Focus Areas — Clean Hairline Rows */}
        {focusAreas.length > 0 && (
          <div className="space-y-8 pt-12 border-t border-slate-200">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {about.pillarsEyebrow}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                {about.pillarsTitle}
              </h3>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {focusAreas.map((area, idx) => (
                <div
                  key={`${area.index}-${idx}`}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono-code text-xs text-slate-400">
                      {area.index}
                    </span>
                    <h4 className="text-lg font-semibold text-slate-950">
                      {area.title}
                    </h4>
                  </div>
                  <p className="md:col-span-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Our Journey & Our Theme — ORCA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 pt-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              {about.journeyEyebrow}
            </p>
            <h3 className="text-2xl font-bold text-slate-950 tracking-tight">
              {about.journeyTitle}
            </h3>
            <p className="text-base text-slate-700 leading-[1.75]">
              {about.journeyText}
            </p>
            <div className="pt-4 border-t border-slate-200 flex items-center gap-6 text-xs text-slate-500 uppercase tracking-wider font-medium">
              <span>{about.journeyMeta1}</span>
              <span>{about.journeyMeta2}</span>
            </div>
          </div>

          <div className="bg-[#002855] text-white rounded-xl p-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F7A81B]">
              {about.themeEyebrow}
            </p>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {about.themeTitle}
            </h3>
            <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
              <p className="font-semibold text-white">{about.themeHeadline}</p>
              {about.themePara1 && <p>{about.themePara1}</p>}
              {about.themePara2 && <p className="text-white font-medium">{about.themePara2}</p>}
              {about.themePara3 && <p className="text-slate-300">{about.themePara3}</p>}
            </div>
          </div>
        </div>

        {onOpenJoin && (
          <div className="pt-10 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-base text-slate-700 font-medium">
              {about.ctaText}
            </p>
            <button
              type="button"
              onClick={onOpenJoin}
              className="self-start sm:self-auto bg-[#002855] hover:bg-[#001d3d] text-white text-sm font-medium px-6 py-2.5 rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{about.ctaButton}</span>
              <ArrowRight className="w-4 h-4 text-[#F7A81B]" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
