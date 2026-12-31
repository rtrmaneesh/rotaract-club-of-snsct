import { FOUR_WAY_TEST } from '../data/clubData';
import { Compass, CheckCircle } from 'lucide-react';

export default function FourWayTest() {
  return (
    <section id="four-way-test" className="py-14 sm:py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 text-center mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-[#002855] text-xs font-bold px-3.5 py-1.5 rounded-full mb-3 shadow-2xs">
            <Compass className="w-3.5 h-3.5 text-[#002855]" />
            <span>Ethical Foundation • Rotary International</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
            The 4-Way Test of Things We Think, Say or Do
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 font-medium max-w-xl mx-auto">
            Recited at the start of every official Rotaract meeting, serving as our moral guide in leadership, community drives, and peer friendships.
          </p>
        </div>

        {/* 4 Test Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FOUR_WAY_TEST.map((item, idx) => (
            <div
              key={`four-way-item-${item.num || idx}-${idx}`}
              id={`four-way-${item.num}`}
              className="bg-white border border-slate-200 hover:border-[#002855] rounded-2xl p-6 transition-all flex flex-col justify-between shadow-2xs hover:shadow-md"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#002855] text-white font-black text-sm flex items-center justify-center mb-4 shadow-2xs">
                  {item.num}
                </div>
                <h3 className="font-extrabold text-base sm:text-lg text-slate-950 mb-2 leading-snug">
                  {item.question}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-[#002855]">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Rotaract Standard of Conduct</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Citation */}
        <div className="mt-10 text-center text-xs text-slate-500 font-medium">
          Created in 1932 by Rotarian Herbert J. Taylor and adopted by Rotary International worldwide.
        </div>

      </div>
    </section>
  );
}
