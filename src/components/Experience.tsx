import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { Briefcase, Building2, MapPin, TrendingUp, CheckCircle, ChevronRight, Award } from 'lucide-react';
import { playClickSound } from '../lib/sound';

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE_DATA[0].id);

  const toggleExpand = (id: string) => {
    playClickSound();
    setExpandedId(expandedId === id ? '' : id);
  };

  return (
    <section id="experience" className="py-24 px-4 sm:px-8 bg-[#FAFAF7] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-6 border-b border-[#ECECEC]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-[#176B5F] rounded-full" />
              <span className="text-xs font-mono-acc uppercase tracking-widest text-[#176B5F] font-bold">
                02 // MY CAREER JOURNEY & ROLES
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-black text-[#1A1A1A] uppercase tracking-tight">
              MY EXPERIENCE <br />
              IN THE <span className="text-[#176B5F]">CREATOR ECONOMY</span>
            </h2>
          </div>

          <div className="max-w-md text-sm text-[#666666] font-medium">
            A timeline of my professional roles executing impactful creator campaigns, building relationships, and driving authentic growth.
          </div>
        </div>

        {/* Interactive Experience Timeline Cards */}
        <div className="space-y-6">
          {EXPERIENCE_DATA.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={{
                  scale: isExpanded ? 1.01 : 1,
                  borderColor: isExpanded ? '#176B5F' : '#E5E5DF',
                }}
                className={`bg-white border rounded-3xl p-6 sm:p-8 transition-all duration-300 shadow-xl shadow-black/5 folder-card-glow cursor-pointer ${
                  isExpanded ? 'border-[#176B5F] bg-white' : 'border-[#E5E5DF] hover:border-[#176B5F]/50'
                }`}
                onClick={() => toggleExpand(item.id)}
                data-cursor-text="VIEW"
              >
                {/* Card Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#EAF4F2] text-[#176B5F] flex items-center justify-center shrink-0 font-bold">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-mono-acc font-bold text-[#176B5F] bg-[#EAF4F2] px-2.5 py-1 rounded-md uppercase">
                          {item.period}
                        </span>
                        <span className="text-xs font-mono-acc text-[#666666] flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {item.location}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#1A1A1A] mt-2">
                        {item.role}
                      </h3>
                      
                      <div className="flex items-center gap-2 text-base font-bold text-[#555555]">
                        <Building2 className="w-4 h-4 text-[#176B5F]" />
                        <span>{item.company}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Metric Pill Badges */}
                  <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                    {item.metrics.map((metric, mIdx) => (
                      <div
                        key={mIdx}
                        className="bg-[#FAFAF7] border border-[#ECECEC] px-4 py-2 rounded-xl text-center min-w-[110px]"
                      >
                        <span className="block text-xl font-black font-display text-[#1A1A1A]">
                          {metric.value}
                        </span>
                        <span className="block text-[10px] font-mono-acc text-[#666666] uppercase">
                          {metric.label}
                        </span>
                      </div>
                    ))}

                    <div className="p-2 rounded-full bg-[#FAFAF7] text-[#176B5F]">
                      <ChevronRight
                        className={`w-6 h-6 transition-transform duration-300 ${
                          isExpanded ? 'rotate-90 text-[#176B5F]' : 'text-[#888888]'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Expanded Details Section */}
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 pt-6 border-t border-[#ECECEC] space-y-6"
                  >
                    <p className="text-base text-[#444444] font-medium leading-relaxed">
                      {item.description}
                    </p>

                    <div>
                      <h4 className="text-xs font-mono-acc font-bold text-[#1A1A1A] uppercase tracking-wider mb-3">
                        KEY ACCOMPLISHMENTS & RESPONSIBILITIES
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {item.highlights.map((hl, hIdx) => (
                          <div
                            key={hIdx}
                            className="bg-[#FAFAF7] p-3.5 rounded-xl border border-[#ECECEC] flex items-start gap-3"
                          >
                            <CheckCircle className="w-4 h-4 text-[#176B5F] shrink-0 mt-0.5" />
                            <span className="text-sm text-[#222222] font-medium leading-normal">{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono-acc font-bold text-[#1A1A1A] uppercase tracking-wider mb-2">
                        SPECIALIZED SKILLS & PLATFORMS USED
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3 py-1 bg-[#EAF4F2] text-[#176B5F] text-xs font-bold rounded-lg uppercase tracking-wider"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
