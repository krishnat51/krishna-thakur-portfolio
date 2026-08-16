import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import { Mail, Linkedin, Instagram, FileText, Send, CheckCircle2, Sparkles, Copy, Check } from 'lucide-react';
import { playClickSound, playSuccessSound } from '../lib/sound';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    opportunity: 'Full-Time Role / Opportunity',
    message: '',
  });

  const handleCopyEmail = () => {
    playClickSound();
    navigator.clipboard.writeText(PORTFOLIO_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xnpagqqp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          opportunity: formData.opportunity,
          message: formData.message
        })
      });

      if (response.ok) {
        playSuccessSound();
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          opportunity: 'Full-Time Role / Opportunity',
          message: '',
        });
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMsg(
          data?.errors?.map((err: { message: string }) => err.message).join(', ') ||
          'Failed to send message. Please try again or email directly.'
        );
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 bg-[#FAFAF7] relative overflow-hidden">
      {/* Background Subtle Radial Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#176B5F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Massive Statement Headline */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-[#176B5F] rounded-full" />
            <span className="text-xs font-mono-acc uppercase tracking-widest text-[#176B5F] font-bold">
              05 // LET'S CONNECT
            </span>
          </div>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display font-black text-[#1A1A1A] uppercase tracking-tight leading-[0.9]">
            LET'S CONNECT<span className="text-[#176B5F]">.</span> <br />
            GET IN <span className="text-[#176B5F]">TOUCH.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#555555] font-medium leading-relaxed">
            Thanks for stopping by my portfolio. Feel free to reach out if you'd like to collaborate, discuss career opportunities, or simply connect.
          </p>
        </div>

        {/* Folder Contact Composite Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E5E5DF] rounded-3xl p-6 sm:p-8 shadow-xl shadow-black/5 folder-card-glow space-y-6">
              
              <div className="pb-4 border-b border-[#ECECEC]">
                <span className="text-xs font-mono-acc text-[#176B5F] font-bold uppercase tracking-wider block mb-1">
                  DIRECT CONTACT
                </span>
                <h3 className="text-2xl font-extrabold font-display text-[#1A1A1A]">
                  REACH KRISHNA THAKUR
                </h3>
              </div>

              {/* Email Copy Card */}
              <div className="bg-[#FAFAF7] border border-[#ECECEC] p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="block text-[11px] font-mono-acc text-[#888888] uppercase">Email Address</span>
                  <span className="text-sm font-bold text-[#1A1A1A]">{PORTFOLIO_INFO.email}</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-white border border-[#E5E5DF] text-[#176B5F] hover:bg-[#EAF4F2] transition-colors shadow-sm"
                  title="Copy Email Address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Social Channels */}
              <div className="space-y-3">
                <a
                  href={PORTFOLIO_INFO.linkedin}
                  target="www.linkedin.com/in/krishna-thakur-2b9976303"
                  rel="noopener noreferrer"
                  className="p-4 bg-[#FAFAF7] border border-[#ECECEC] rounded-2xl flex items-center justify-between hover:border-[#176B5F] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-5 h-5 text-[#176B5F]" />
                    <span className="text-sm font-bold text-[#1A1A1A]">LinkedIn Profile</span>
                  </div>
                  <span className="text-xs font-mono-acc text-[#176B5F] group-hover:translate-x-1 transition-transform">
                    Connect →
                  </span>
                </a>

                <a
                  href={PORTFOLIO_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-[#FAFAF7] border border-[#ECECEC] rounded-2xl flex items-center justify-between hover:border-[#176B5F] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-[#176B5F]" />
                    <span className="text-sm font-bold text-[#1A1A1A]">Instagram Profile</span>
                  </div>
                  <span className="text-xs font-mono-acc text-[#176B5F] group-hover:translate-x-1 transition-transform">
                    Follow →
                  </span>
                </a>
              </div>

              {/* Download Resume */}
              <a
                href="/Krishna_Thakur_Resume.pdf"
                download="Krishna_Thakur_Resume.pdf"
                onClick={() => {
                  playClickSound();
                }}
                className="w-full py-4 bg-[#FAFAF7] text-[#1A1A1A] font-bold text-xs uppercase tracking-wider rounded-2xl border border-[#E5E5DF] hover:bg-[#ECECEC] transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#176B5F]" />
                <span>Download Resume (PDF)</span>
              </a>

            </div>
          </div>

          {/* Right Column: Personal Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E5E5DF] rounded-3xl p-6 sm:p-10 shadow-2xl relative">
              
              <div className="pb-6 border-b border-[#ECECEC] mb-8">
                <span className="text-xs font-mono-acc text-[#176B5F] font-bold uppercase tracking-wider block mb-1">
                  GET IN TOUCH
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#1A1A1A]">
                  SEND A MESSAGE
                </h3>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 bg-[#EAF4F2]/80 border border-[#176B5F]/30 rounded-2xl text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-[#176B5F] text-white flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black font-display text-[#1A1A1A]">
                    MESSAGE SENT!
                  </h4>
                  <p className="text-sm text-[#444444] max-w-md mx-auto font-medium">
                    Thank you for reaching out. Krishna Thakur will get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#176B5F] transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-acc font-bold text-[#1A1A1A] uppercase mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Alex Johnson"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAF7] border border-[#ECECEC] rounded-xl text-sm font-semibold focus:outline-none focus:border-[#176B5F]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-acc font-bold text-[#1A1A1A] uppercase mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#FAFAF7] border border-[#ECECEC] rounded-xl text-sm font-semibold focus:outline-none focus:border-[#176B5F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-acc font-bold text-[#1A1A1A] uppercase mb-2">
                      Opportunity / Purpose
                    </label>
                    <select
                      name="opportunity"
                      value={formData.opportunity}
                      onChange={(e) => setFormData({ ...formData, opportunity: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAFAF7] border border-[#ECECEC] rounded-xl text-sm font-semibold focus:outline-none focus:border-[#176B5F]"
                    >
                      <option>Full-Time Role / Opportunity</option>
                      <option>Campaign Collaboration</option>
                      <option>General Connection & Networking</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-acc font-bold text-[#1A1A1A] uppercase mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      name="message"
                      required
                      placeholder="Hi Krishna, I'd love to connect regarding..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAFAF7] border border-[#ECECEC] rounded-xl text-sm font-semibold focus:outline-none focus:border-[#176B5F]"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#176B5F] text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-[#0F5148] transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
