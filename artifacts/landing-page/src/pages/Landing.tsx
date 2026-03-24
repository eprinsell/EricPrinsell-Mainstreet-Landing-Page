import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, ShieldCheck, FileCheck, ArrowRight, ChevronRight, Linkedin, Check, Menu, X } from "lucide-react";
import { LeadFormModal } from "@/components/LeadFormModal";
import mainstreetLogo from "/m-logo.png";

const BRAND_GRADIENT = "linear-gradient(90deg, #4f6ef7 0%, #3DB87A 100%)";
const BRAND_GRADIENT_DIAG = "linear-gradient(135deg, #4f6ef7 0%, #3DB87A 100%)";

export default function Landing() {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* ── NAV ───────────────────────────────────────────────────── */}
      <header className="fixed top-0 w-full z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5">
            <img
              src={mainstreetLogo}
              alt="MainStreet"
              className="h-8 w-auto"
              style={{ mixBlendMode: "multiply" }}
            />
            <span className="text-base font-bold tracking-tight text-gray-900 uppercase hidden sm:block">
              MainStreet
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/overview" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              R&D Overview
            </a>
            <a href="/qualify" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Check Eligibility
            </a>
            <button
              onClick={openModal}
              className="text-sm font-bold text-white px-5 py-2.5 rounded-full transition-all hover:opacity-90 shadow-md hover:shadow-lg"
              style={{ background: BRAND_GRADIENT }}
            >
              Discover Your Credits →
            </button>
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-50"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-5 py-4 flex flex-col gap-3">
            <a href="/overview" className="text-sm font-medium text-gray-700 py-2">R&D Overview</a>
            <a href="/qualify" className="text-sm font-medium text-gray-700 py-2">Check Eligibility</a>
            <button
              onClick={() => { setMobileMenuOpen(false); openModal(); }}
              className="text-sm font-bold text-white w-full py-3 rounded-full"
              style={{ background: BRAND_GRADIENT }}
            >
              Discover Your Credits →
            </button>
          </div>
        )}
      </header>

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="pt-28 pb-20 px-5 bg-white">
        <div className="max-w-4xl mx-auto text-center">

          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#4f6ef7]" />
            <span className="text-xs font-semibold text-blue-700 tracking-wide">$22 Billion Government Tax Incentive Program</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.05] mb-6"
          >
            Find out how much<br />
            <span
              className="inline-block"
              style={{
                background: BRAND_GRADIENT_DIAG,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              your business is owed
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            MainStreet helps technology companies identify, calculate, and claim
            R&D tax credits in partnership with your CPA. Takes 2 minutes. Our team handles everything else.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={openModal}
              className="w-full sm:w-auto text-white font-bold px-8 py-4 rounded-full text-base flex items-center justify-center gap-2 transition-all hover:opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
              style={{ background: BRAND_GRADIENT }}
            >
              Discover Your Credits
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href="/qualify"
              className="text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors flex items-center gap-1"
            >
              Check eligibility <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Checklist */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2"
          >
            {[
              "No cost to find out what you qualify for",
              "Credits average $50,000+ per business",
              "Expert CPA review included",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-gray-500">
                <div
                  className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: BRAND_GRADIENT }}
                >
                  <Check className="w-2.5 h-2.5 text-white" />
                </div>
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── STATS BAND ────────────────────────────────────────────── */}
      <section className="border-y border-gray-100 bg-gray-50 py-10 px-5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { stat: "$22B", label: "Annual program size" },
            { stat: "500+", label: "Companies helped" },
            { stat: "$50K+", label: "Avg. credit per business" },
            { stat: "15–20%", label: "Success fee only" },
          ].map((item) => (
            <div key={item.stat}>
              <div
                className="text-3xl font-extrabold mb-1"
                style={{
                  background: BRAND_GRADIENT_DIAG,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {item.stat}
              </div>
              <div className="text-xs font-medium text-gray-500">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-bold tracking-widest text-[#4f6ef7] uppercase mb-3">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Simple, start-to-finish
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="w-6 h-6" />,
                step: "01",
                title: "Automatic Discovery",
                desc: "We continuously scan your payroll, vendors, and expenses to find every credit you qualify for — no manual work required.",
              },
              {
                icon: <FileCheck className="w-6 h-6" />,
                step: "02",
                title: "Expert CPA Review",
                desc: "Software finds the money, humans verify it. Every credit is rigorously reviewed by licensed CPAs before filing.",
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                step: "03",
                title: "Full Audit Protection",
                desc: "We stand behind our work 100%. In the rare event of an audit, our expert team defends your claim at no extra cost.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white"
                    style={{ background: BRAND_GRADIENT }}
                  >
                    {f.icon}
                  </div>
                  <span className="text-3xl font-extrabold text-gray-100">{f.step}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── READY TO CLAIM ────────────────────────────────────────── */}
      <section className="py-16 px-5 bg-white">
        <div className="max-w-2xl mx-auto">
          <div
            className="rounded-3xl p-10 text-center"
            style={{ background: "linear-gradient(160deg, #0f1117 0%, #111827 100%)" }}
          >
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3 tracking-tight">
              Ready to claim your credits?
            </h2>
            <p className="text-gray-400 text-sm mb-8">
              Takes 2 minutes. Our team handles everything else.
            </p>
            <button
              onClick={openModal}
              className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full text-base transition-all hover:opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
              style={{ background: BRAND_GRADIENT }}
            >
              Discover Your Credits
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* ── PRICING STRIP ─────────────────────────────────────────── */}
      <section className="py-14 px-5 bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest text-[#4f6ef7] uppercase mb-3">Pricing</p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            No upfront cost. No hidden fees. We only get paid when you do.
          </p>
          <div className="inline-flex items-baseline gap-1 mb-6">
            <span className="text-6xl font-extrabold" style={{
              background: BRAND_GRADIENT_DIAG,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>15–20%</span>
            <span className="text-gray-400 text-sm font-medium ml-2">success-based fee</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            {[
              "Pay over 12 months",
              "$1M IRS audit protection",
              "Fee scales down as you grow",
              "IRS-ready documentation",
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#3DB87A]" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────── */}
      <footer className="bg-white border-t border-gray-100 py-10 px-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <img
              src={mainstreetLogo}
              alt="MainStreet"
              className="h-7 w-auto"
              style={{ mixBlendMode: "multiply" }}
            />
            <span className="text-sm font-bold text-gray-400 uppercase tracking-tight">MainStreet</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a
              href="https://www.mainstreet.com/legal/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-700 transition-colors"
            >
              Terms
            </a>
            <a
              href="https://www.mainstreet.com/legal/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-700 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.linkedin.com/in/ericprinsell"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full bg-gray-100 hover:bg-[#0A66C2] hover:text-white transition-all text-gray-500"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-xs text-gray-400">
            © 2025 MainStreet · Confidential
          </p>
        </div>
      </footer>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} startStep={1} />
    </div>
  );
}
