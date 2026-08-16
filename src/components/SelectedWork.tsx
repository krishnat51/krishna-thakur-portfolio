import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Eye, ArrowUpRight, Sparkles, Play, AlertCircle, ExternalLink } from 'lucide-react';
import { REELS_DATA } from '../data/portfolioData';
import { ReelItem } from '../types';
import { playClickSound } from '../lib/sound';

export const SelectedWork: React.FC = () => {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#FAFAF7] relative overflow-hidden">
      {/* Background Subtle Accents */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#176B5F]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#176B5F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#176B5F] rounded-full" />
              <span className="text-xs font-mono-acc uppercase tracking-widest text-[#176B5F] font-bold">
                03 // SELECTED REELS & CAMPAIGNS
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-black text-[#1A1A1A] uppercase tracking-tight">
              SELECTED <br />
              <span className="text-[#176B5F]">WORK.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-[#555555] font-medium leading-relaxed"
          >
            A selection of influencer collaborations, campaign executions, and creator partnerships I've worked on.
          </motion.p>
        </div>

        {/* 3x2 Grid of Reel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {REELS_DATA.map((reel, idx) => (
            <ReelCard key={reel.id} reel={reel} index={idx} onClick={() => setActiveReel(reel)} />
          ))}
        </div>

      </div>

      {/* Reel Video Player Modal */}
      <AnimatePresence>
        {activeReel && (
          <ReelModal reel={activeReel} onClose={() => setActiveReel(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

interface ReelCardProps {
  reel: ReelItem;
  index: number;
  onClick: () => void;
}

const ReelCard: React.FC<ReelCardProps> = ({ reel, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleClick = () => {
    playClickSound();
    onClick();
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback
        });
      }
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="bg-white border border-[#E5E5DF] rounded-3xl p-4 shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-black/10 transition-all duration-300 group hover:-translate-y-2 hover:scale-[1.02] hover:border-[#176B5F]/30 cursor-pointer flex flex-col justify-between"
      data-cursor-text="PLAY"
    >
      {/* Video Thumbnail Container (Aspect Ratio 9/16 Vertical Reel Format) */}
      <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-[#FAFAF7] mb-4 group-hover:shadow-md transition-all">
        {/* Static Poster Image */}
        <img
          src={reel.posterUrl}
          alt={`${reel.brand} - ${reel.campaign}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.02]"
        />

        {/* Hover Video Preview (Smooth fade in/out) */}
        {reel.videoUrl && (
          <video
            ref={videoRef}
            src={reel.videoUrl}
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedData={() => setVideoLoaded(true)}
            onCanPlay={() => setVideoLoaded(true)}
            onPlaying={() => setVideoLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover rounded-2xl transition-all duration-500 ${
              isHovered ? 'opacity-100 scale-[1.02]' : 'opacity-0 scale-100 pointer-events-none'
            }`}
          />
        )}

        {/* Subtle Dark Vignette on Hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 rounded-2xl transition-opacity duration-300 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <span className="bg-black/60 backdrop-blur-md text-white text-[11px] font-mono-acc px-3 py-1 rounded-full flex items-center gap-1.5 font-semibold shadow-sm">
            <Sparkles className="w-3 h-3 text-[#176B5F]" />
            {reel.category}
          </span>
          {reel.views && (
            <span className="bg-white/90 backdrop-blur-md text-[#1A1A1A] text-[11px] font-mono-acc px-2.5 py-1 rounded-full flex items-center gap-1 font-bold shadow-sm">
              <Eye className="w-3 h-3 text-[#176B5F]" />
              {reel.views}
            </span>
          )}
        </div>

        {/* Bottom-Center Floating PLAY REEL ↗ Indicator on Hover */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center z-10 pointer-events-none">
          <div
            className={`transition-all duration-300 transform ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            } bg-black/75 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono-acc font-bold tracking-wider px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-xl`}
          >
            <Play className="w-3 h-3 fill-white text-white" />
            <span>PLAY REEL ↗</span>
          </div>
        </div>
      </div>

      {/* Card Info Below Reel */}
      <div className="px-1 pb-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-mono-acc text-[#176B5F] font-bold uppercase tracking-wider">
            {reel.brand}
          </span>
          <span className="text-[10px] font-mono-acc text-[#888888] uppercase">
            Featured Reel
          </span>
        </div>

        <h3 className="text-xl font-bold font-display text-[#1A1A1A] group-hover:text-[#176B5F] transition-colors mb-1.5 line-clamp-1">
          {reel.campaign}
        </h3>

        <p className="text-xs text-[#555555] font-medium leading-relaxed line-clamp-2">
          {reel.description}
        </p>
      </div>
    </motion.div>
  );
};

interface ReelModalProps {
  reel: ReelItem;
  onClose: () => void;
}

const ReelModal: React.FC<ReelModalProps> = ({ reel, onClose }) => {
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setHasError(false);
  }, [reel.id]);

  const videoSource = reel.videoUrl || '';
  const instagramUrl = reel.reelUrl || '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div
        className="fixed inset-0"
        onClick={() => {
          playClickSound();
          onClose();
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 bg-white border border-[#E5E5DF] rounded-3xl p-5 sm:p-7 max-w-lg w-full shadow-2xl overflow-hidden max-h-[94vh] flex flex-col my-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#ECECEC] mb-4">
          <div>
            <span className="text-xs font-mono-acc text-[#176B5F] font-bold uppercase">
              {reel.brand}
            </span>
            <h3 className="text-xl font-black font-display text-[#1A1A1A]">
              {reel.campaign}
            </h3>
          </div>
          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-[#FAFAF7] border border-[#E5E5DF] text-[#1A1A1A] font-bold flex items-center justify-center hover:bg-[#ECECEC] transition-colors"
            title="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Video Player (Aspect Ratio 9/16 Vertical Reel, Object-Fit Contain) */}
        <div className="relative w-full aspect-[9/14] sm:aspect-[9/15] rounded-2xl overflow-hidden bg-black mb-4 flex items-center justify-center border border-[#ECECEC]">
          {!hasError && videoSource ? (
            <video
              key={videoSource}
              ref={videoRef}
              src={videoSource}
              poster={reel.posterUrl}
              preload="metadata"
              controls
              playsInline
              autoPlay
              className="w-full h-full object-contain rounded-2xl"
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="p-6 text-center space-y-3 bg-[#FAFAF7] w-full h-full flex flex-col items-center justify-center text-[#1A1A1A]">
              <AlertCircle className="w-8 h-8 text-[#176B5F] mx-auto" />
              <p className="text-sm font-semibold text-[#1A1A1A]">
                This Reel is currently unavailable.
              </p>
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-acc font-bold text-[#176B5F] hover:underline"
                >
                  <span>View it on Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Optional Instagram Link CTA */}
        {instagramUrl && (
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 bg-[#FAFAF7] text-[#176B5F] border border-[#ECECEC] hover:border-[#176B5F] font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 mb-3 active:scale-[0.99]"
          >
            <Instagram className="w-4 h-4" />
            <span>View on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#444444] font-medium leading-relaxed mb-3">
          {reel.description}
        </p>

        {/* Footer Meta */}
        <div className="flex items-center justify-between pt-3 border-t border-[#ECECEC] text-xs font-mono-acc font-semibold text-[#666666]">
          <span>Category: {reel.category}</span>
          {reel.views && <span className="text-[#176B5F]">Views: {reel.views}</span>}
        </div>
      </motion.div>
    </div>
  );
};

