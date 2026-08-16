import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, TrendingUp, Users, BarChart2, ShieldCheck, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import { playClickSound } from '../lib/sound';
import { BrandLogos } from './BrandLogos';

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 16;
      const y = (e.clientY / innerHeight - 0.5) * 16;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToNext = () => {
    playClickSound();
    const element = document.getElementById('about');
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 px-4 sm:px-8 flex flex-col justify-between overflow-hidden bg-[#FAFAF7]">
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
        
        {/* Top Folder Bar Meta Information */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#ECECEC]"
        >
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#176B5F] animate-pulse" />
            <span className="text-xs font-mono-acc font-semibold uppercase tracking-widest text-[#1A1A1A]">
              KRISHNA THAKUR <span className="text-[#176B5F] font-bold">//</span> PERSONAL PORTFOLIO <span className="text-[#176B5F] font-bold">.</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono-acc text-[#666666]">
            <span>LOCATION: NEW DELHI, IN</span>
            <span className="hidden sm:inline text-gray-300">•</span>
            <span className="hidden sm:inline font-bold text-[#176B5F]">OPEN TO OPPORTUNITIES</span>
          </div>
        </motion.div>

        {/* Hero Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Primary CTA */}
          <div className="lg:col-span-7">
            <span className="label-micro mb-4">
              INFLUENCER MARKETING EXECUTIVE
            </span>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl lg:text-8xl xl:text-[90px] font-display font-black text-[#1A1A1A] uppercase leading-[0.88] tracking-tight"
            >
              KRISHNA<br />
              THAKUR<span className="text-[#176B5F]">.</span><br />
              INFLUENCER<br />
              <span className="text-[#176B5F]">MARKETING<span className="text-[#1A1A1A]">.</span></span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 max-w-xl text-base sm:text-lg text-[#444444] font-medium leading-relaxed"
            >
              I help brands build meaningful creator partnerships through thoughtful outreach, campaign execution, and performance-driven influencer marketing.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                onClick={scrollToNext}
                className="btn-primary"
                data-cursor-text="WORK"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Floating Dossier Cards & Matrix Widgets */}
          <div className="lg:col-span-5 relative min-h-[460px] flex items-center justify-center">
            
            {/* Main Profile Folder dossier card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                x: mousePos.x * 0.6,
                y: mousePos.y * 0.6,
              }}
              className="profile-folder w-full max-w-xs z-20 folder-card-glow"
            >
              <div className="w-full aspect-[4/5] bg-[#FAFAF7] rounded-2xl mb-4 relative overflow-hidden border border-[#E5E5DF] p-1 shadow-inner group">
                <img
                  src="https://i.ibb.co/zh9g9Z96/Whats-App-Image-2026-08-07-at-11-36-16-PM.jpg"
                  alt="Krishna Thakur Executive Profile"
                  className="w-full h-full object-cover object-[center_top] rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>

              <span className="label-micro mb-1">Executive Profile</span>
              <h2 className="text-xl font-bold font-display text-[#1A1A1A] mb-1">
                Krishna Thakur
              </h2>
              <p className="text-xs text-[#666666] leading-relaxed mb-4 font-medium">
                Influencer Marketing Executive specializing in bridging high-tier creators with premium global brands.
              </p>

              <div>
                <span className="experience-tag">Outreach</span>
                <span className="experience-tag">Negotiation</span>
                <span className="experience-tag">Execution</span>
                <span className="experience-tag">Strategy</span>
              </div>
            </motion.div>

            {/* Floating Active Campaign Widget */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{
                x: mousePos.x * -0.9,
                y: mousePos.y * -0.9,
              }}
              className="absolute -top-4 -right-2 sm:right-2 z-30 bg-white border border-[#ECECEC] rounded-2xl p-4 shadow-xl w-56 transform -rotate-3"
            >
              <span className="label-micro mb-2">My Highlights</span>
              <div className="text-xs font-bold text-[#1A1A1A] mb-2">
                75+ Creator Collaborations
              </div>
              <div className="h-1.5 w-full bg-[#F0F0F0] rounded-full mb-2 overflow-hidden">
                <div className="w-4/5 h-full bg-[#176B5F] rounded-full" />
              </div>
              <div className="flex justify-between text-[11px] font-mono-acc font-semibold text-[#666666]">
                <span>Content Views</span>
                <span className="text-[#176B5F] font-bold">4.5M+</span>
              </div>
            </motion.div>

            {/* Floating Performance Matrix Widget */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={{
                x: mousePos.x * 1.2,
                y: mousePos.y * 1.2,
              }}
              className="absolute -bottom-6 -left-2 sm:left-0 z-30 bg-white border border-[#ECECEC] rounded-2xl p-4 shadow-xl w-64 transform rotate-1"
            >
              <span className="label-micro">Core Competencies</span>
              <div className="flex items-end gap-2 h-14 mt-2 mb-3">
                <div className="w-1/5 h-[50%] bg-[#EAF4F2] rounded-t" />
                <div className="w-1/5 h-[75%] bg-[#EAF4F2] rounded-t" />
                <div className="w-1/5 h-[100%] bg-[#176B5F] rounded-t" />
                <div className="w-1/5 h-[65%] bg-[#EAF4F2] rounded-t" />
                <div className="w-1/5 h-[90%] bg-[#EAF4F2] rounded-t" />
              </div>
              <div className="text-xs font-bold font-mono-acc text-[#1A1A1A] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#176B5F]" />
                <span>72% Outreach Response Rate</span>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Editorial Brand Strip & Stats Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 pt-10 border-t border-[#ECECEC] flex flex-col items-center gap-12"
        >
          {/* Official Brand Logos - Single Horizontal Row */}
          <div className="w-full">
            <BrandLogos />
          </div>

          {/* Key Metric Stat Blocks */}
          <div className="grid grid-cols-3 gap-8 sm:gap-16 max-w-2xl w-full justify-items-center pt-2 border-t border-[#F0F0EC]/80">
            <div className="stat-block text-center">
              <div className="stat-number">75+</div>
              <div className="stat-label">Collaborations</div>
            </div>
            <div className="stat-block text-center">
              <div className="stat-number">4.5M+</div>
              <div className="stat-label">Content Views</div>
            </div>
            <div className="stat-block text-center">
              <div className="stat-number">30+</div>
              <div className="stat-label">Campaigns Assisted</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

