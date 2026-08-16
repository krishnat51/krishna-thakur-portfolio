import React from 'react';
import { motion } from 'motion/react';
import { TOOLS_DATA } from '../data/portfolioData';

export const Tools: React.FC = () => {
  return (
    <section id="tools" className="py-24 px-4 sm:px-8 bg-[#FAFAF7] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#ECECEC]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#176B5F] rounded-full" />
              <span className="text-xs font-mono-acc uppercase tracking-widest text-[#176B5F] font-bold">
                04 // MY TOOLKIT & SKILLS
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-black text-[#1A1A1A] uppercase tracking-tight">
              MY TOOLKIT <br />
              <span className="text-[#176B5F]">& PLATFORMS</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-[#666666] font-medium">
            Software, platforms, and analytical tools I rely on daily for scouting creators, campaign coordination, visual direction, and performance analysis.
          </p>
        </div>

        {/* Floating Icon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TOOLS_DATA.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white border border-[#E5E5DF] rounded-2xl p-5 shadow-md hover:shadow-xl hover:border-[#176B5F] transition-all duration-300 folder-card-glow group relative cursor-pointer"
              data-cursor-text="TOOL"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-transform group-hover:scale-110 overflow-hidden mb-4"
                style={{ backgroundColor: tool.color }}
              >
                {tool.logoUrl ? (
                  <img
                    src={tool.logoUrl}
                    alt={`${tool.name} official logo`}
                    className={
                      tool.name === 'Modash'
                        ? 'w-full h-full object-cover'
                        : tool.name === 'Canva'
                        ? 'w-7 h-7 object-contain'
                        : 'w-6 h-6 object-contain'
                    }
                    loading="lazy"
                    draggable={false}
                  />
                ) : (
                  <span className="font-bold text-white text-xs">{tool.name.charAt(0)}</span>
                )}
              </div>

              <h3 className="text-base font-extrabold text-[#1A1A1A] group-hover:text-[#176B5F] transition-colors">
                {tool.name}
              </h3>

              <span className="block text-[11px] font-mono-acc text-[#888888] uppercase mt-0.5">
                {tool.category}
              </span>

              <p className="text-xs text-[#555555] font-medium mt-3 pt-3 border-t border-[#ECECEC] leading-tight">
                {tool.useCase}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
