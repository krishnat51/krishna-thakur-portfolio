import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';
import { playClickSound, toggleSound, isSoundEnabled } from '../lib/sound';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'tools', label: 'Tools' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    playClickSound();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) playClickSound();
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-4 px-4 sm:px-8`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & Folder Stamp */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 text-left group focus:outline-none"
            data-cursor-text="HOME"
          >
            <div className="w-10 h-10 rounded-lg bg-[#176B5F] text-white flex items-center justify-center font-bold text-lg shadow-md transition-transform group-hover:scale-105 group-hover:rotate-3">
              KT
            </div>
            <div>
              <span className="block font-extrabold text-sm tracking-wider uppercase text-[#1A1A1A] group-hover:text-[#176B5F] transition-colors">
                KRISHNA THAKUR
              </span>
              <span className="block text-[11px] font-mono-acc text-[#666666] uppercase tracking-widest">
                Influencer Marketing Executive • Portfolio
              </span>
            </div>
          </button>

          {/* Desktop Floating Pill Navbar */}
          <nav
            className={`hidden lg:flex items-center gap-1 px-3 py-2 rounded-full border transition-all duration-300 ${
              scrolled
                ? 'bg-white/85 backdrop-blur-md border-[#E5E5DF] shadow-lg shadow-black/5'
                : 'bg-white/60 backdrop-blur-sm border-[#EBEAE5]'
            }`}
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 uppercase tracking-wider ${
                    isActive
                      ? 'text-[#176B5F]'
                      : 'text-[#555555] hover:text-[#1A1A1A] hover:bg-[#FAFAF7]'
                  }`}
                  data-cursor-text="VIEW"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 bg-[#EAF4F2] rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Sound Toggle */}
            <button
              onClick={handleSoundToggle}
              className="p-2.5 text-[#555555] hover:text-[#176B5F] bg-white border border-[#E5E5DF] hover:border-[#176B5F] rounded-lg transition-all shadow-sm active:scale-95"
              title={soundOn ? 'Mute UI Feedback Sounds' : 'Enable UI Feedback Sounds'}
              data-cursor-text="AUDIO"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
            </button>

            {/* Direct Contact Button */}
            <button
              onClick={() => scrollToSection('contact')}
              className="hidden md:flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#176B5F] hover:bg-[#0F5148] rounded-lg transition-all shadow-md shadow-[#176B5F]/20 hover:shadow-lg hover:shadow-[#176B5F]/30 active:scale-95"
              data-cursor-text="TALK"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 text-[#1A1A1A] bg-white border border-[#E5E5DF] rounded-lg shadow-sm"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-20 z-30 p-4 lg:hidden"
          >
            <div className="bg-white/95 backdrop-blur-xl border border-[#EBEAE5] rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#ECECEC]">
                <span className="text-xs font-bold uppercase tracking-widest text-[#176B5F]">
                  Navigation Menu
                </span>
                <span className="text-xs font-mono-acc text-gray-400">Krishna Thakur Portfolio</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left px-3 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'bg-[#EAF4F2] text-[#176B5F]'
                        : 'text-[#1A1A1A] hover:bg-[#FAFAF7]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
