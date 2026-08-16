import React, { useState, useEffect } from 'react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import { ArrowUp, Sparkles, Clock } from 'lucide-react';
import { playClickSound } from '../lib/sound';

export const Footer: React.FC = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      // Format time in India (New Delhi)
      const nycTime = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setTime(nycTime);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-[#ECECEC] py-12 px-4 sm:px-8 text-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left: Brand stamp & Live NYC Clock */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-center sm:text-left">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#176B5F] text-white flex items-center justify-center font-bold text-xs">
              KT
            </div>
            <span className="font-extrabold text-sm tracking-wider uppercase">
              KRISHNA THAKUR
            </span>
          </div>

          <span className="hidden sm:inline text-gray-300">•</span>

          <div className="flex items-center gap-1.5 text-xs font-mono-acc text-[#666666]">
            <Clock className="w-3.5 h-3.5 text-[#176B5F]" />
            <span>NEW DELHI TIME: {time || '10:17 AM'} IST</span>
          </div>
        </div>

        {/* Center: Animated Social Links */}
        <div className="flex items-center gap-6 text-xs font-mono-acc font-bold uppercase tracking-wider">
          <a
            href={PORTFOLIO_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="relative py-1 hover:text-[#176B5F] transition-colors group"
          >
            LinkedIn
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#176B5F] transition-all group-hover:w-full" />
          </a>

          <a
            href={PORTFOLIO_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="relative py-1 hover:text-[#176B5F] transition-colors group"
          >
            Instagram
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#176B5F] transition-all group-hover:w-full" />
          </a>

          <a
            href={`mailto:${PORTFOLIO_INFO.email}`}
            className="relative py-1 hover:text-[#176B5F] transition-colors group"
          >
            Email
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#176B5F] transition-all group-hover:w-full" />
          </a>
        </div>

        {/* Right: Scroll to top & Copyright */}
        <div className="flex items-center gap-4">
          <span className="text-[11px] font-mono-acc text-[#888888]">
            © {new Date().getFullYear()} KRISHNA THAKUR. ALL RIGHTS RESERVED.
          </span>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E5E5DF] text-[#1A1A1A] hover:bg-[#176B5F] hover:text-white transition-all shadow-sm"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
