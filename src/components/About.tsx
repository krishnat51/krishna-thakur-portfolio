import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import { Shield, Sparkles, Award, Target, Check, FileDown, ArrowRight } from 'lucide-react';
import { playClickSound } from '../lib/sound';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intro' | 'expertise' | 'approach'>('intro');

  const handleTabChange = (tab: 'intro' | 'expertise' | 'approach') => {
    playClickSound();
    setActiveTab(tab);
  };

  const coreSkills = [
    'Creator Discovery & Scouting',
    'FTC & Legal Compliance',
    'Whitelisting & Spark Ads',
    'Contract & Rate Negotiation',
    'UGC Briefing & Scripting',
    'Multi-Touch Attribution',
    'Product Seeding Logistics',
    'Affiliate Ecosystem Design'
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-8 bg-[#FAFAF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-[#176B5F] rounded-full" />
            <span className="text-xs font-mono-acc uppercase tracking-widest text-[#176B5F] font-bold">
              01 // PERSONAL PROFILE & BACKGROUND
            </span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-display font-black text-[#1A1A1A] uppercase tracking-tight">
            STRATEGY, OUTREACH <br className="hidden sm:inline" />
            <span className="text-[#176B5F]">& CREATOR RELATIONSHIPS.</span>
          </h2>
        </div>

        {/* Master Folder Container */}
        <div className="bg-white border border-[#E5E5DF] rounded-3xl p-4 sm:p-8 shadow-2xl shadow-black/5 relative">
          
          {/* Top Folder Tab Selector Bar */}
          <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#ECECEC] mb-8">
            <button
              onClick={() => handleTabChange('intro')}
              className={`px-5 py-3 rounded-t-xl font-mono-acc text-xs uppercase tracking-wider font-bold transition-all ${
                activeTab === 'intro'
                  ? 'bg-[#176B5F] text-white shadow-md'
                  : 'bg-[#FAFAF7] text-[#666666] hover:bg-[#EBEAE5] hover:text-[#1A1A1A]'
              }`}
              data-cursor-text="TAB"
            >
              WHO I AM & MY STORY
            </button>
            <button
              onClick={() => handleTabChange('expertise')}
              className={`px-5 py-3 rounded-t-xl font-mono-acc text-xs uppercase tracking-wider font-bold transition-all ${
                activeTab === 'expertise'
                  ? 'bg-[#176B5F] text-white shadow-md'
                  : 'bg-[#FAFAF7] text-[#666666] hover:bg-[#EBEAE5] hover:text-[#1A1A1A]'
              }`}
              data-cursor-text="TAB"
            >
              MY CORE STRENGTHS
            </button>
            <button
              onClick={() => handleTabChange('approach')}
              className={`px-5 py-3 rounded-t-xl font-mono-acc text-xs uppercase tracking-wider font-bold transition-all ${
                activeTab === 'approach'
                  ? 'bg-[#176B5F] text-white shadow-md'
                  : 'bg-[#FAFAF7] text-[#666666] hover:bg-[#EBEAE5] hover:text-[#1A1A1A]'
              }`}
              data-cursor-text="TAB"
            >
              MY CAMPAIGN MINDSET
            </button>
          </div>

          {/* Folder Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Portrait Photo & Quick Stats */}
            <div className="lg:col-span-5 space-y-5">
              <div className="relative group rounded-3xl border border-[#E5E5DF] bg-[#FAFAF7] p-2 shadow-xl shadow-black/5 overflow-hidden">
                <div className="w-full aspect-[10/11] rounded-2xl overflow-hidden bg-[#F0F0EC] relative">
                  <img
                    src="https://i.ibb.co/zh9g9Z96/Whats-App-Image-2026-08-07-at-11-36-16-PM.jpg"
                    alt="Krishna Thakur - Influencer Marketing Executive"
                    className="w-full h-full object-cover object-[center_top] rounded-2xl transition-transform duration-700 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Bottom Right Repositioned Overlay Badge */}
                  <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-white/95 backdrop-blur-md border border-[#E5E5DF] p-3 sm:p-3.5 rounded-2xl shadow-xl max-w-[200px] sm:max-w-[230px] transition-transform duration-300 group-hover:-translate-y-1">
                    <span className="block text-[10px] font-mono-acc text-[#176B5F] font-bold uppercase tracking-wider">
                      CURRENT FOCUS
                    </span>
                    <span className="block text-xs sm:text-sm font-extrabold text-[#1A1A1A] leading-tight mt-0.5">
                      Influencer Marketing Executive
                    </span>
                    <span className="block text-[10px] sm:text-[11px] text-[#666666] mt-0.5 leading-snug font-medium">
                      Managing Full-Lifecycle Creator Partnerships
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Metrics Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FAFAF7] p-4 rounded-2xl border border-[#ECECEC]">
                  <span className="block text-3xl font-black font-display text-[#176B5F]">6+ MOS</span>
                  <span className="block text-xs font-mono-acc text-[#666666] uppercase mt-1">Industry Experience</span>
                </div>
                <div className="bg-[#FAFAF7] p-4 rounded-2xl border border-[#ECECEC]">
                  <span className="block text-3xl font-black font-display text-[#1A1A1A]">75+</span>
                  <span className="block text-xs font-mono-acc text-[#666666] uppercase mt-1">Collaborations</span>
                </div>
              </div>
            </div>

            {/* Right Column: Tabbed Dossier Details */}
            <div className="lg:col-span-7">
              {activeTab === 'intro' && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="bg-[#EAF4F2]/60 border border-[#176B5F]/20 p-6 rounded-2xl">
                    <span className="text-xs font-mono-acc text-[#176B5F] font-bold uppercase tracking-wider block mb-2">
                      Hi, I'm Krishna Thakur 👋
                    </span>
                    <p className="text-xl font-bold text-[#1A1A1A] leading-snug">
                      "I’m passionate about cultivating meaningful creator relationships and transforming authentic storytelling into compelling, high-impact campaigns."
                    </p>
                  </div>

                  <p className="text-base sm:text-lg text-[#444444] leading-relaxed">
                    {PORTFOLIO_INFO.bio}
                  </p>

                  <p className="text-base sm:text-lg text-[#444444] leading-relaxed">
                    My journey is rooted in a genuine fascination with creator culture, digital communities, and the evolving influence of social media. Over the past six months, I’ve refined my expertise across creator scouting, outreach, rate negotiation, UGC briefing, relationship management, and campaign coordination, with a constant focus on bringing clarity, authenticity, and intent to every partnership.
                  </p>

                  <div className="pt-4 border-t border-[#ECECEC] flex flex-wrap items-center gap-4">
                    <a
                      href="#contact"
                      className="px-6 py-3 bg-[#176B5F] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#0F5148] transition-all flex items-center gap-2 shadow-md"
                    >
                      <span>Let's Connect</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <a
                      href="/Krishna_Thakur_Resume.pdf"
                      download="Krishna_Thakur_Resume.pdf"
                      onClick={() => {
                        playClickSound();
                      }}
                      className="px-6 py-3 bg-[#FAFAF7] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider rounded-xl border border-[#E5E5DF] hover:bg-[#ECECEC] transition-all flex items-center gap-2"
                    >
                      <FileDown className="w-4 h-4 text-[#176B5F]" />
                      <span>Download Resume (PDF)</span>
                    </a>
                  </div>
                </motion.div>
              )}

              {activeTab === 'expertise' && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold font-display text-[#1A1A1A]">
                    MY PERSONAL STRENGTHS
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Creator Outreach & Discovery',
                      'Negotiation & Persuasion',
                      'Relationship Management',
                      'Campaign Coordination & Execution',
                      'Clear & Consistent Communication',
                      'Adaptability & Problem Solving',
                      'Performance & Engagement Tracking',
                      'Multi-brand Management'
                    ].map((skill, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#FAFAF7] border border-[#ECECEC] rounded-xl flex items-center gap-3 hover:border-[#176B5F] transition-all"
                      >
                        <div className="w-6 h-6 rounded-full bg-[#EAF4F2] text-[#176B5F] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-bold text-[#1A1A1A]">{skill}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 bg-[#1A1A1A] text-white rounded-2xl mt-6 space-y-3">
                    <span className="text-xs font-mono-acc text-[#218A7B] font-bold uppercase tracking-widest">
                      MY WORK ETHIC
                    </span>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      I take pride in clear communication, meticulous follow-ups, and building long-term goodwill with creators while ensuring brand goals and timelines are consistently met.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'approach' && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold font-display text-[#1A1A1A]">
                    HOW I APPROACH CAMPAIGNS
                  </h3>

                  <div className="space-y-4">
                    <div className="p-5 bg-[#FAFAF7] border border-[#ECECEC] rounded-2xl">
                      <span className="block text-xs font-mono-acc text-[#176B5F] font-bold uppercase">01. CREATOR FIT & AUTHENTICITY</span>
                      <p className="text-sm text-[#444444] mt-1">
                        I look for creators whose voice and audience organically match the brand. Authentic interest creates content that resonates far deeper than standard sponsored reads.
                      </p>
                    </div>

                    <div className="p-5 bg-[#FAFAF7] border border-[#ECECEC] rounded-2xl">
                      <span className="block text-xs font-mono-acc text-[#176B5F] font-bold uppercase">02. CLEAR CREATIVE FREEDOM</span>
                      <p className="text-sm text-[#444444] mt-1">
                        I craft flexible briefs that guide messaging without stifling creator originality. Giving creators space to do what they do best yields the highest engagement.
                      </p>
                    </div>

                    <div className="p-5 bg-[#FAFAF7] border border-[#ECECEC] rounded-2xl">
                      <span className="block text-xs font-mono-acc text-[#176B5F] font-bold uppercase">03. DATA & ATTRIBUTION</span>
                      <p className="text-sm text-[#444444] mt-1">
                        From promo code tracking to link placement and engagement analysis, I measure what works to continuously refine future outreach and campaign strategies.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
