import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, ShieldCheck, FileCheck, ArrowRight, ChevronRight, Menu } from "lucide-react";
import { LeadFormModal } from "@/components/LeadFormModal";

export default function Landing() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass-panel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Minimal Logo Mark */}
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center transform rotate-3">
              <div className="w-3 h-3 bg-primary-foreground rounded-sm" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">MainStreet</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#solutions" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Solutions</a>
            <a href="#how-it-works" className="text-sm font-medium text-white/80 hover:text-white transition-colors">How it Works</a>
            <a href="#resources" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Resources</a>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-sm font-semibold bg-white text-background px-5 py-2.5 rounded-full hover:bg-gray-100 transition-colors shadow-sm"
            >
              Log In
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-sm font-bold bg-primary text-primary-foreground px-6 py-2.5 rounded-full hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.5)] hover:-translate-y-0.5"
            >
              Get Started
            </button>
          </nav>
          
          <button className="md:hidden text-white/80 hover:text-white p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-32 md:pt-48 md:pb-48 px-4 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Subtle background glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-semibold text-white/90 uppercase tracking-wider">New: AI-Powered Credit Discovery</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-8 leading-[1.05]"
          >
            Unlock Your Business's <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#4ADE80] to-primary text-glow">Maximum Tax Savings</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
          >
            MainStreet helps growing businesses automatically find and apply for R&D tax credits, hiring credits, and government incentives — <span className="text-white font-semibold">saving an average of $50,000 per year.</span>
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center w-full sm:w-auto"
          >
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto text-lg font-bold bg-primary text-primary-foreground px-10 py-5 rounded-2xl hover:bg-[#22c55e]/90 transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_50px_rgba(34,197,94,0.5)] hover:-translate-y-1 flex items-center justify-center gap-3 group"
            >
              See How Much You Could Save
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="mt-5 text-sm text-white/50 font-medium">
              Join 3,000+ companies already saving with MainStreet
            </p>
          </motion.div>
        </div>

        {/* Wavy bottom divider transitioning to white section */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
          <svg className="relative block w-full h-[60px] md:h-[120px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
          </svg>
        </div>
      </section>

      {/* Social Proof Section (White BG) */}
      <section className="bg-white pt-10 pb-20 px-4 relative z-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-8">Trusted by innovative companies backed by</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simulated Logos with Typography */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#F26522] rounded flex items-center justify-center text-white font-bold font-sans text-xl leading-none pt-0.5">Y</div>
              <span className="text-2xl font-bold font-sans tracking-tight text-gray-900">Combinator</span>
            </div>
            <span className="text-3xl font-serif font-bold tracking-tighter text-gray-900">Forbes</span>
            <span className="text-3xl font-bold tracking-tighter text-gray-900 flex items-center gap-1">
              <span className="text-primary">Tech</span>Crunch
            </span>
            <span className="text-2xl font-black italic tracking-tight text-gray-900">WIRED</span>
          </div>
        </div>
      </section>

      {/* Features Section (White BG) */}
      <section id="features" className="bg-white py-24 px-4 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
              Found money, automatically.
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We connect to your payroll and accounting systems to uncover every dollar you're owed by state and federal governments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Search className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">Automatic Discovery</h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                We continuously scan your payroll, vendors, and expenses to find every single credit you qualify for without any manual work on your end.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <FileCheck className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">Expert CPA Review</h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                Software finds the money, humans verify it. Every credit is rigorously reviewed by licensed CPAs to ensure absolute compliance before filing.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 hover:shadow-xl hover:border-gray-200 transition-all duration-300 hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">Full Audit Protection</h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                We stand behind our work 100%. In the rare event of an audit, our expert tax team will defend your claim at no additional cost to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section (Dark BG) */}
      <section className="bg-background py-32 px-4 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-8">
            Ready to claim your cash?
          </h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            Takes 2 minutes to set up. We only get paid when we find you money. Zero risk, massive upside.
          </p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="text-lg font-bold bg-primary text-primary-foreground px-12 py-5 rounded-2xl hover:bg-[#22c55e]/90 transition-all duration-300 shadow-[0_0_30px_rgba(34,197,94,0.2)] hover:shadow-[0_0_50px_rgba(34,197,94,0.4)] hover:-translate-y-1 inline-flex items-center gap-3 group"
          >
            Get Started Now
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background text-white/50 py-16 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center transform rotate-3">
                <div className="w-2 h-2 bg-primary-foreground rounded-sm" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">MainStreet</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Automatically uncovering tax credits and incentives for startups and growing businesses.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">R&D Tax Credits</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Hiring Incentives</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} MainStreet. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>

      {/* The Modal */}
      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
