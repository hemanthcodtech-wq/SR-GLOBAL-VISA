import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Image as ImageIcon, Film } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const galleryModules = import.meta.glob(
  '../../Gallery/*.{jpg,jpeg,png,webp,mp4,webm}',
  { eager: true, import: 'default' }
);

export default function GallerySection() {
  const [filter, setFilter] = useState('All');
  const [activeItem, setActiveItem] = useState(null);

  const items = useMemo(() => {
    return Object.entries(galleryModules).map(([path, url], index) => {
      const isVideo = /\.(mp4|webm)$/i.test(path);
      return {
        id: index,
        url,
        type: isVideo ? 'video' : 'image',
        name: path.split('/').pop(),
      };
    });
  }, []);

  if (items.length === 0) return null;

  const filtered = items.filter((item) => {
    if (filter === 'Photos') return item.type === 'image';
    if (filter === 'Videos') return item.type === 'video';
    return true;
  });

  return (
    <section className="py-20 lg:py-28 bg-[#F8F5EE] border-t border-[#E5DED2]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Our Gallery"
            title="Moments &"
            highlight="Global Stories."
            description="Highlights from our Hyderabad consultancy, client interactions, and international journeys."
          />

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            {['All', 'Photos', 'Videos'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-xs font-display uppercase tracking-wider rounded-sm border transition-colors ${
                  filter === tab
                    ? 'bg-[#081C35] text-white border-[#081C35]'
                    : 'bg-white text-[#081C35] border-[#E5DED2] hover:border-[#C9A66B]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-[#E5DED2] bg-[#081C35] cursor-pointer shadow-sm"
            >
              {item.type === 'video' ? (
                <>
                  <video
                    src={item.url}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#081C35]/30 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#C9A66B] text-[#081C35] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute top-3 right-3 bg-[#081C35]/80 text-[#C9A66B] px-2.5 py-1 rounded-sm text-[10px] font-display uppercase tracking-wider flex items-center gap-1">
                    <Film className="w-3 h-3" /> Video
                  </span>
                </>
              ) : (
                <>
                  <img
                    src={item.url}
                    alt="SR Global Visas Gallery"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 bg-[#081C35]/80 text-[#C9A66B] px-2.5 py-1 rounded-sm text-[10px] font-display uppercase tracking-wider flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ImageIcon className="w-3 h-3" /> View
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[80] bg-[#081C35]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close gallery preview"
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 text-white hover:bg-[#C9A66B] hover:text-[#081C35] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full max-h-[85vh] flex items-center justify-center"
            >
              {activeItem.type === 'video' ? (
                <video
                  src={activeItem.url}
                  controls
                  autoPlay
                  className="max-w-full max-h-[85vh] rounded-sm shadow-2xl border border-[#C9A66B]/30"
                />
              ) : (
                <img
                  src={activeItem.url}
                  alt="Gallery preview"
                  className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl border border-[#C9A66B]/30"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
