import { useState } from 'react';
import { GALLERY_PHOTOS } from '../data/clubData';
import { GalleryPhoto } from '../types';
import ImageWithFallback from './ImageWithFallback';
import { Camera, MapPin, Calendar, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Community' | 'Installation' | 'Fellowship & Sports' | 'Workshops'>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const filteredPhotos = GALLERY_PHOTOS.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  const handleNext = () => {
    if (!activePhoto) return;
    const currentIndex = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
    const nextIndex = (currentIndex + 1) % filteredPhotos.length;
    setActivePhoto(filteredPhotos[nextIndex]);
  };

  const handlePrev = () => {
    if (!activePhoto) return;
    const currentIndex = filteredPhotos.findIndex((p) => p.id === activePhoto.id);
    const prevIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setActivePhoto(filteredPhotos[prevIndex]);
  };

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold text-[#002855] uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-[#002855]" />
              <span>Moments &amp; Fieldwork</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Captured Club Memories
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl font-medium">
              Snapshots from our community outreaches, annual installation, blood donation drives, and district sports meets.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
            {(['All', 'Community', 'Installation', 'Fellowship & Sports', 'Workshops'] as const).map((cat, idx) => (
              <button
                key={`gallery-filter-${cat}-${idx}`}
                id={`gallery-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#002855] text-white shadow-2xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 shadow-2xs'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredPhotos.map((photo, idx) => (
            <div
              key={`gallery-photo-${photo.id || idx}-${idx}`}
              id={`photo-card-${photo.id}`}
              onClick={() => setActivePhoto(photo)}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-slate-200 hover:border-[#002855] bg-white transition-all flex flex-col justify-between hover:shadow-md shadow-2xs"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                />
                
                <div className="absolute top-2.5 left-2.5 bg-[#002855]/90 backdrop-blur-xs text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold shadow-xs">
                  {photo.category}
                </div>

                <div className="absolute inset-0 bg-[#002855]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <div className="p-2 rounded-full bg-white/90 text-[#002855] shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Photo Caption */}
              <div className="p-4 space-y-2.5 bg-white flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3 className="font-extrabold text-xs sm:text-sm text-slate-950 group-hover:text-[#002855] line-clamp-1 transition-colors">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed font-normal">
                    {photo.caption}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#002855]" />
                    <span className="truncate max-w-[120px]">{photo.location}</span>
                  </span>
                  <span>Photo: {photo.photographer}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activePhoto && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
            <div className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[92vh]">
              
              {/* Close Button */}
              <button
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo view"
                className="absolute top-3 right-3 z-10 bg-white/90 hover:bg-white text-slate-700 p-2 rounded-full cursor-pointer transition-colors shadow-md border border-slate-200"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Controls */}
              <button
                onClick={handlePrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-slate-800 p-2.5 rounded-full cursor-pointer transition-colors shadow-md border border-slate-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-slate-800 p-2.5 rounded-full cursor-pointer transition-colors shadow-md border border-slate-200"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image Frame */}
              <div className="flex-1 overflow-hidden bg-slate-950 flex items-center justify-center min-h-[300px]">
                <ImageWithFallback
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="max-h-[60vh] sm:max-h-[68vh] w-auto max-w-full object-contain"
                />
              </div>

              {/* Details & Caption */}
              <div className="p-5 sm:p-6 bg-white text-slate-900 border-t border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-950">
                    {activePhoto.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#002855]" />
                      {activePhoto.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#002855]" />
                      {activePhoto.location}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {activePhoto.caption}
                </p>

                <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 font-medium border-t border-slate-100">
                  <span>Photo credits: {activePhoto.photographer}</span>
                  <span className="text-slate-500 font-semibold">Rotaract Club of SNS College of Technology Archives</span>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
