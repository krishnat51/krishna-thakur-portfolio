import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
}

const BRANDS: BrandItem[] = [
  {
    id: 'design-cart',
    name: 'The Design Cart',
    category: 'Sourcing & Fashion Tech',
    logoUrl: 'https://i.ibb.co/wN45R3Ts/tdc-logo.png',
  },
  {
    id: 'popcorn-company',
    name: 'Popcorn & Company',
    category: 'Gourmet Food & D2C',
    logoUrl: 'https://i.ibb.co/Qv71mLRG/pnc-logo.png',
  },
  {
    id: 'desi-local',
    name: 'Desi Local Co.',
    category: 'Hyper-Local & Culinary',
    logoUrl: 'https://i.ibb.co/9mtXZ5wR/dlc-logo.png',
  },
  {
    id: 'amani-mart',
    name: 'Amani Mart',
    category: 'Lifestyle & Beauty D2C',
    logoUrl: 'https://i.ibb.co/dsvt7X5W/amani-logo.png',
  },
];

export const BrandLogos: React.FC = () => {
  const [hoveredBrand, setHoveredBrand] = useState<string | null>(null);

  return (
    <div className="w-full flex flex-nowrap items-center justify-center sm:justify-between gap-4 sm:gap-8 md:gap-12 overflow-x-auto no-scrollbar py-4 px-1">
      {BRANDS.map((brand, index) => {
        const isHovered = hoveredBrand === brand.id;

        return (
          <motion.div
            key={brand.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.5 + index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            onMouseEnter={() => setHoveredBrand(brand.id)}
            onMouseLeave={() => setHoveredBrand(null)}
            className="relative flex flex-col items-center flex-shrink-0 group cursor-pointer py-2 px-1"
          >
            {/* Logo Container with 100-150px height and 260-320px max width */}
            <motion.div
              animate={{
                scale: isHovered ? 1.05 : 1,
              }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative flex items-center justify-center h-[100px] sm:h-[125px] md:h-[145px] lg:h-[150px] w-[180px] sm:w-[240px] md:w-[280px] lg:w-[320px] max-w-[320px] p-2"
            >
              {/* Soft Shadow / Glow on Hover */}
              {isHovered && (
                <div className="absolute inset-0 bg-black/5 blur-xl rounded-2xl pointer-events-none transition-all duration-300" />
              )}

              {/* Exact Uploaded Official Logo Image - Scaled up 250-350% */}
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="w-full h-full object-contain transition-all duration-300 filter drop-shadow-sm"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Interactive Tooltip on Hover */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="absolute top-full mt-1 z-30 pointer-events-none flex flex-col items-center"
                >
                  {/* Tooltip Arrow */}
                  <div className="w-2 h-2 bg-[#1A1A1A] rotate-45 border-t border-l border-white/10 -mb-1" />

                  {/* Tooltip Card */}
                  <div className="bg-[#1A1A1A]/95 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full shadow-2xl border border-white/15 flex items-center gap-2 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 bg-[#176B5F] rounded-full animate-pulse" />
                    <span className="text-xs font-bold tracking-wide">
                      {brand.name}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono-acc uppercase border-l border-white/20 pl-2">
                      {brand.category}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};
