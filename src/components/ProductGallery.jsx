import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Play, X, Volume2, VolumeX } from 'lucide-react';
import LiveEngravingPreview from './LiveEngravingPreview';

export default function ProductGallery({
  activeColor,
  isPersonalized,
  engravingText,
  selectedFont,
  letterSpacing,
  textSize,
  textAlignment,
  engravingColor,
  textPosition,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  // Gallery items - first is always the customizable hero tumbler
  const galleryItems = [
    {
      type: 'customizable',
      id: 'main-hero',
      label: 'Main Product',
    },
    {
      type: 'image',
      src: '/odyssey_lifestyle.png',
      alt: 'Odyssey Tumbler in modern luxury interior',
    },
    {
      type: 'video',
      // High-quality close-up engraving / craftsmanship video loop
      src: 'https://player.vimeo.com/external/394839832.sd.mp4?s=d0013b190f845d045d4c9973a216db8a209b533d&profile_id=165&oauth2_token_id=57447761',
      thumbnail: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=150&q=80',
      label: 'Craftsmanship Video',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
      alt: 'Odyssey Tumbler vacuum double-wall insulation display',
    },
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  // Get active item representation
  const activeItem = galleryItems[activeIndex];

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4 w-full">
      {/* Vertical Thumbnail Strip (Desktop) / Horizontal (Mobile) */}
      <div className="flex flex-row md:flex-col gap-3 justify-center md:justify-start overflow-x-auto md:overflow-x-visible no-scrollbar pb-2 md:pb-0">
        {galleryItems.map((item, idx) => (
          <button
            key={item.id || idx}
            onClick={() => setActiveIndex(idx)}
            className={`relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden flex-shrink-0 bg-[#F9F9FB] border-2 transition-all duration-300 ${
              activeIndex === idx ? 'border-luxury-gold ring-2 ring-luxury-gold/20' : 'border-transparent hover:border-gray-300'
            }`}
          >
            {item.type === 'customizable' ? (
              <img
                src={
                  activeColor.name.toLowerCase() === 'matte black'
                    ? '/odyssey_tumbler_black.png'
                    : activeColor.name.toLowerCase() === 'ghost white'
                    ? '/odyssey_tumbler_white.png'
                    : activeColor.name.toLowerCase() === 'brushed silver'
                    ? '/odyssey_tumbler_silver.png'
                    : activeColor.name.toLowerCase() === 'rose gold'
                    ? '/odyssey_tumbler_rosegold.png'
                    : '/odyssey_tumbler_gold.png'
                }
                alt="Product preview thumbnail"
                className="w-full h-full object-contain p-1"
              />
            ) : item.type === 'image' ? (
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
            ) : (
              <div className="relative w-full h-full">
                <img src={item.thumbnail} alt="Video thumbnail" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Play size={16} className="text-white fill-current" />
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Main Display Container */}
      <div className="relative flex-1 aspect-[4/5] rounded-2xl overflow-hidden bg-[#F9F9FB] border border-gray-100 group shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex + activeColor.name}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full"
          >
            {activeItem.type === 'customizable' ? (
              <div className="w-full h-full">
                <LiveEngravingPreview
                  activeColor={activeColor}
                  isPersonalized={isPersonalized}
                  engravingText={engravingText}
                  selectedFont={selectedFont}
                  letterSpacing={letterSpacing}
                  textSize={textSize}
                  textAlignment={textAlignment}
                  engravingColor={engravingColor}
                  textPosition={textPosition}
                />
              </div>
            ) : activeItem.type === 'image' ? (
              <div className="w-full h-full hover-zoom-container cursor-zoom-in relative" onClick={() => setIsLightboxOpen(true)}>
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="relative w-full h-full bg-black">
                <video
                  src={activeItem.src}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted={isVideoMuted}
                  playsInline
                />
                {/* Custom Video Controls */}
                <button
                  onClick={() => setIsVideoMuted(!isVideoMuted)}
                  className="absolute bottom-4 right-4 p-2 bg-black/60 hover:bg-black/80 rounded-full text-white backdrop-blur transition-colors"
                >
                  {isVideoMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <div className="absolute top-4 left-4 px-2 py-1 bg-black/60 rounded text-[10px] uppercase font-sans tracking-widest text-white backdrop-blur">
                  Live Loop
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Lightbox / Zoom Overlay Trigger */}
        {activeItem.type !== 'video' && (
          <button
            onClick={() => setIsLightboxOpen(true)}
            className="absolute top-4 right-4 p-3 bg-white/80 hover:bg-white text-luxury-black rounded-full shadow-md backdrop-blur transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
          >
            <Maximize2 size={16} />
          </button>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-5xl max-h-[85vh] w-full h-full flex items-center justify-center"
            >
              {activeItem.type === 'customizable' ? (
                <div className="w-[85vw] h-[80vh] max-w-2xl">
                  <LiveEngravingPreview
                    activeColor={activeColor}
                    isPersonalized={isPersonalized}
                    engravingText={engravingText}
                    selectedFont={selectedFont}
                    letterSpacing={letterSpacing}
                    textSize={textSize}
                    textAlignment={textAlignment}
                    engravingColor={engravingColor}
                    textPosition={textPosition}
                  />
                </div>
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
