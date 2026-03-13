import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ArrowRight,
  Clock,
  AlertCircle,
  TrendingUp,
  Users,
  CheckCircle,
  Building2,
  Cpu,
  Package,
  FileText,
  Quote,
} from "lucide-react";
import { LeadFormModal } from "@/components/LeadFormModal";
import mLogo from "/m-logo.png";

const BRAND_GRADIENT = "linear-gradient(135deg, #1B4332, #3DB87A)";
const CTA_GRADIENT = "linear-gradient(135deg, #3DB87A, #2563EB)";

function CTAButton({ onClick, label = "See How Much You Could Save", size = "md" }: { onClick: () => void; label?: string; size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "text-sm px-5 py-2.5 rounded-xl gap-2",
    md: "text-base px-8 py-4 rounded-2xl gap-2.5",
    lg: "text-lg px-10 py-5 rounded-2xl gap-3",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center font-bold text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 shadow-lg group ${sizeClasses[size]}`}
      style={{ background: CTA_GRADIENT, boxShadow: "0 0 25px rgba(61,184,122,0.3)" }}
    >
      {label}
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </button>
  );
}

// ── Slide content ──────────────────────────────────────────────────────────────

function SlideWhat() {
  return (
    <div className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="px-8 py-6 border-b border-gray-100" style={{ background: "hsl(38,25%,97%)" }}>
        <p className="text-xs font-bold tracking-widest text-[#3DB87A] uppercase mb-1">R&D Tax Credit Eligibility</p>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">What is the Federal R&D Tax Credit?</h3>
      </div>
      <div className="px-8 py-7 grid md:grid-cols-2 gap-8">
        <div className="space-y-5">
          <p className="text-gray-600 leading-relaxed">
            The R&D Tax Credit is a <span className="font-bold text-gray-900">$22B government tax incentive program</span> that rewards
            U.S. companies for their investments in innovation and technology development.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 rounded-xl border border-[#3DB87A]/20 bg-[#3DB87A]/5">
              <CheckCircle className="w-5 h-5 text-[#3DB87A] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-gray-900 text-sm">Dollar-for-Dollar Reduction</p>
                <p className="text-xs text-gray-500 mt-0.5">of Income Tax Liability owed</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl border border-[#3DB87A]/20 bg-[#3DB87A]/5">
              <CheckCircle className="w-5 h-5 text-[#3DB87A] mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-gray-900 text-sm">Carryforward Credits</p>
                <p className="text-xs text-gray-500 mt-0.5">Up to 20 years</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">Highly Qualified Roles</p>
          <div className="grid grid-cols-2 gap-2">
            {["C-Suite & Executives", "Project Managers", "Engineers", "Product Development", "Quality Assurance", "Software Developers", "Scientists"].map((role) => (
              <div key={role} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 border border-gray-100">
                <div className="w-1.5 h-1.5 rounded-full bg-[#3DB87A] shrink-0" />
                <span className="text-xs font-medium text-gray-700">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideExpenses() {
  const expenses = [
    { num: "01", icon: <Users className="w-5 h-5" />, title: "Wages for Qualified Roles", desc: "Salaries for employees directly engaged in R&D activities" },
    { num: "02", icon: <Package className="w-5 h-5" />, title: "Supplies & Materials", desc: "Physical materials consumed or used in the R&D process" },
    { num: "03", icon: <Cpu className="w-5 h-5" />, title: "Software / Cloud Services", desc: "SaaS tools, platforms, and hosting used to develop or test" },
    { num: "04", icon: <FileText className="w-5 h-5" />, title: "Contractors & Consultants (1099)", desc: "65% of payments to third-party R&D contractors" },
  ];
  return (
    <div className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="px-8 py-6 border-b border-gray-100" style={{ background: "hsl(38,25%,97%)" }}>
        <p className="text-xs font-bold tracking-widest text-[#3DB87A] uppercase mb-1">R&D Tax Credit Eligibility</p>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
          Qualifying <span style={{ color: "#3DB87A" }}>Expenses</span>
        </h3>
      </div>
      <div className="p-6 grid md:grid-cols-2 gap-4">
        {expenses.map((e) => (
          <div key={e.num} className="relative p-6 rounded-2xl text-white overflow-hidden group" style={{ background: BRAND_GRADIENT }}>
            <div className="absolute top-4 right-4 text-2xl font-black opacity-20">{e.num}</div>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">{e.icon}</div>
            <h4 className="font-bold text-base mb-1.5">{e.title}</h4>
            <p className="text-sm text-white/70 leading-relaxed">{e.desc}</p>
            <CheckCircle className="absolute bottom-4 right-4 w-5 h-5 text-[#3DB87A]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SlideBenefits() {
  const benefits = [
    {
      num: "1",
      title: "Restate Year-End Financials",
      desc: "Show better P&L and balance sheet data — more attractive for outside investors or your next capital raise",
      highlight: false,
    },
    {
      num: "2",
      title: "Increase Creditworthiness",
      desc: "Stronger financials improve your position with banks and lenders for future investment opportunities",
      highlight: false,
    },
    {
      num: "3",
      title: "Direct IRS Refund Check",
      desc: "Cash in hand today — immediate liquidity to reinvest in your business",
      highlight: true,
    },
  ];
  return (
    <div className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="px-8 py-6 border-b border-gray-100" style={{ background: "hsl(38,25%,97%)" }}>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">Three Immediate Benefits</h3>
      </div>
      <div className="px-8 py-6 space-y-3">
        {benefits.map((b) => (
          <div
            key={b.num}
            className="flex items-start gap-5 p-5 rounded-2xl"
            style={b.highlight ? { background: BRAND_GRADIENT } : { background: "hsl(38,25%,97%)", border: "1px solid #e5e7eb" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-lg shrink-0"
              style={b.highlight ? { background: "rgba(255,255,255,0.2)", color: "white" } : { background: "#1B4332", color: "white" }}
            >
              {b.num}
            </div>
            <div>
              <h4 className={`font-bold text-base mb-1 ${b.highlight ? "text-white" : "text-gray-900"}`}>{b.title}</h4>
              <p className={`text-sm leading-relaxed ${b.highlight ? "text-white/80" : "text-gray-600"}`}>{b.desc}</p>
            </div>
          </div>
        ))}
        <div className="mt-2 p-4 rounded-2xl text-center font-bold text-white text-sm" style={{ background: "#1B4332" }}>
          Why wait? Amend your returns and unlock these benefits now.
        </div>
      </div>
    </div>
  );
}

function SlideDeadlines() {
  return (
    <div className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="px-8 py-6 border-b border-gray-100" style={{ background: "hsl(38,25%,97%)" }}>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">Critical Deadlines &amp; Opportunities</h3>
      </div>
      <div className="p-6 grid md:grid-cols-2 gap-5">
        {/* Left: 3-year lookback */}
        <div className="p-6 rounded-2xl text-white" style={{ background: BRAND_GRADIENT }}>
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-6 h-6" />
            <h4 className="text-xl font-extrabold">3-Year Lookback</h4>
          </div>
          <p className="text-sm text-white/80 leading-relaxed mb-5">
            Federal R&D Tax Credit 'lookback' aligns with open tax years. Direct IRS refunds available for:
          </p>
          <div className="space-y-2 mb-5">
            {["2022 tax year", "2023 tax year", "2024 tax year"].map((yr) => (
              <div key={yr} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#7EEAA8]" />
                <span className="font-bold text-sm">{yr}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-white/60 leading-relaxed">
            Use this cash injection to fund future innovation or hire your next rockstar employee.
          </p>
        </div>

        {/* Right: OBBBA */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl" style={{ background: "#3DB87A" }}>
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="w-4 h-4 text-white" />
              <span className="text-xs font-black tracking-widest text-white uppercase">Urgent</span>
            </div>
            <p className="text-3xl font-extrabold text-white">July 4, 2026</p>
            <p className="text-sm font-semibold text-white/80 mt-1">OBBBA Section 174 Amendment</p>
          </div>

          <div className="p-5 rounded-2xl border-2 border-[#1B4332]/20 bg-[#1B4332]/5">
            <p className="text-xs font-bold tracking-widest text-[#1B4332] uppercase mb-2">Who Qualifies</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Small businesses with average gross receipts under <span className="font-bold">$31M</span> (prior three years)
            </p>
          </div>

          <div className="p-5 rounded-2xl border-2 border-gray-200 bg-gray-50">
            <p className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">What You Gain</p>
            <p className="text-sm text-gray-700 leading-relaxed">
              Immediate deduction + direct IRS refunds for overpaid taxes from forced amortization
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideMA() {
  return (
    <div className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm">
      <div className="px-8 py-6 border-b border-gray-100" style={{ background: "hsl(38,25%,97%)" }}>
        <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">M&amp;A Readiness + Credit Utilization</h3>
      </div>
      <div className="p-6 grid md:grid-cols-2 gap-5">
        {/* Left */}
        <div className="p-6 rounded-2xl text-white space-y-4" style={{ background: BRAND_GRADIENT }}>
          <div>
            <p className="text-4xl font-extrabold">$1M+</p>
            <p className="text-sm text-white/70 mt-1">Average financial impact at exit</p>
          </div>
          <div>
            <p className="text-sm font-bold text-[#7EEAA8] mb-2">M&A Ready? Restate Your Financials Fast.</p>
            <p className="text-sm text-white/80 leading-relaxed">
              R&D tax credits directly improve EBITDA and valuation. MainStreet helps you restate prior year-end financials and P&L
              statements — presenting the strongest possible financial picture to acquirers, investors, and lenders.
            </p>
          </div>
          <ul className="space-y-2 text-sm text-white/80">
            {[
              "Meaningfully increases your EBITDA multiple and exit valuation",
              "Fast financial restatement — days, not months",
              "CPA-ready documentation for due diligence",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-[#7EEAA8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="p-4 rounded-xl bg-white/10 text-center">
            <div className="flex items-center justify-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#7EEAA8]" />
              <span className="font-extrabold text-lg">↑ EBITDA</span>
            </div>
            <p className="text-xs text-white/60 mt-1">Higher valuation multiple at exit</p>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl" style={{ background: "#1B4332" }}>
            <p className="text-xs font-bold tracking-widest text-[#7EEAA8] uppercase mb-3">How (C) Corps Use the R&D Tax Credit</p>
            <p className="text-sm text-white/80 leading-relaxed">
              The R&D tax credit offsets <span className="font-bold text-white">Line 13 — Total Tax</span> on Form 1120
            </p>
          </div>
          <div className="p-5 rounded-2xl" style={{ background: "#1B4332" }}>
            <p className="text-xs font-bold tracking-widest text-[#7EEAA8] uppercase mb-3">How (S) Corp Owners Use the R&D Tax Credit</p>
            <p className="text-sm text-white/80 leading-relaxed">
              Offsets your <span className="text-[#3DB87A] font-bold">personal federal income tax</span> liability on{" "}
              <span className="font-bold text-white">Form 1040, Line 18</span>
            </p>
          </div>
          <div className="p-5 rounded-2xl border-2 border-[#3DB87A]/30 bg-[#3DB87A]/5 text-center">
            <Building2 className="w-8 h-8 text-[#3DB87A] mx-auto mb-2" />
            <p className="text-sm font-bold text-gray-900">Works for Both Entity Types</p>
            <p className="text-xs text-gray-500 mt-1">C Corp · S Corp · LLC taxed as either</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideTestimonials({ onCTA }: { onCTA: () => void }) {
  const testimonials = [
    {
      quote:
        "MainStreet helped us discover credits we didn't know we qualified for. We received a meaningful credit payment mid-year that extended our runway. Money we didn't even know we were owed.",
      name: "Logan Burchett & Steven Plappert",
      title: "Co-Founders, Forecastr",
      result: "Runway extended",
      detail: "Credits received mid-year",
    },
    {
      quote:
        "MainStreet is an incredible find — it has landed my clients $1.24 million in tax savings. Coordinating the work and receiving the R&D tax credit provided significant, tangible value to the bottom line.",
      name: "Lee Sweatt",
      title: "CEO, EquityAPI — Fractional CFO Firm",
      result: "$1.24M saved",
      detail: "Across 3 portfolio companies",
    },
    {
      quote:
        "I wish we'd had MainStreet at Twitter in the early days. Between Product Hunt, AngelList and On Deck, I've met thousands of founders — it's shocking how few are claiming these credits.",
      name: "Josh Buckley",
      title: "CEO, Product Hunt",
      result: "$200M+ saved",
      detail: "For businesses since 2018",
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm flex flex-col">
            <Quote className="w-8 h-8 text-[#3DB87A]/40 mb-4 shrink-0" />
            <p className="text-sm text-gray-700 leading-relaxed italic flex-1 mb-5">"{t.quote}"</p>
            <div className="border-t border-gray-100 pt-4">
              <p className="font-bold text-gray-900 text-sm">{t.name}</p>
              <p className="text-xs text-gray-500 mb-3">{t.title}</p>
              <div className="inline-flex flex-col">
                <span className="text-sm font-extrabold text-[#1B4332]">{t.result}</span>
                <span className="text-xs text-gray-500">{t.detail}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-3xl p-8 text-center" style={{ background: BRAND_GRADIENT }}>
        <p className="text-xl font-extrabold text-white mb-2">Ready to get started?</p>
        <p className="text-sm text-white/70 mb-6">Join thousands of businesses already claiming their R&D credits.</p>
        <CTAButton onClick={onCTA} label="Discover Your Credits" />
      </div>
    </div>
  );
}

// ── Tab accordion ──────────────────────────────────────────────────────────────

interface TabSectionProps {
  title: string;
  subtitle: string;
  badge?: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function TabSection({ title, subtitle, badge, isOpen, onToggle, children }: TabSectionProps) {
  return (
    <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between px-8 py-6 text-left transition-colors duration-200"
        style={{ background: isOpen ? BRAND_GRADIENT : "white" }}
      >
        <div className="flex items-center gap-4">
          {badge && (
            <span
              className="text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full"
              style={isOpen ? { background: "rgba(255,255,255,0.2)", color: "white" } : { background: "#1B433215", color: "#1B4332" }}
            >
              {badge}
            </span>
          )}
          <div>
            <h2 className={`text-xl md:text-2xl font-extrabold tracking-tight ${isOpen ? "text-white" : "text-gray-900"}`}>{title}</h2>
            <p className={`text-sm mt-0.5 ${isOpen ? "text-white/70" : "text-gray-500"}`}>{subtitle}</p>
          </div>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown className={`w-6 h-6 shrink-0 ${isOpen ? "text-white" : "text-gray-400"}`} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-6 pb-6 pt-2 space-y-5" style={{ background: "hsl(38,25%,96%)" }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function InfoPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tab1Open, setTab1Open] = useState(true);
  const [tab2Open, setTab2Open] = useState(false);
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloating(window.scrollY > 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openModal = () => setIsModalOpen(true);

  return (
    <div className="min-h-screen" style={{ background: "hsl(38,25%,95%)" }}>

      {/* Sticky header */}
      <header className="sticky top-0 z-40 backdrop-blur-md border-b border-gray-200/60" style={{ background: "rgba(243,238,230,0.85)" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <img src={mLogo} alt="MainStreet" className="h-12 w-auto" style={{ mixBlendMode: "multiply" }} />
          <CTAButton onClick={openModal} label="Get Started" size="sm" />
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <p className="text-xs font-bold tracking-widest text-[#3DB87A] uppercase mb-4">R&D Tax Credit Resource Center</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4 leading-tight">
            Everything You Need to Know About <br className="hidden md:block" />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: CTA_GRADIENT }}
            >
              R&D Tax Credits
            </span>
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
            Open either section below to explore the full details — then claim yours.
          </p>
          <CTAButton onClick={openModal} label="See How Much You Could Save" size="lg" />
        </motion.div>
      </section>

      {/* Tab sections */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-4">

        <TabSection
          title="R&D Tax Credit Guide"
          subtitle="5 sections covering eligibility, expenses, benefits, deadlines, and M&A impact"
          badge="Education"
          isOpen={tab1Open}
          onToggle={() => setTab1Open((v) => !v)}
        >
          <SlideWhat />
          <SlideExpenses />
          <SlideBenefits />
          <SlideDeadlines />
          <SlideMA />

          {/* In-tab CTA */}
          <div className="rounded-3xl p-8 text-center" style={{ background: BRAND_GRADIENT }}>
            <p className="text-xl font-extrabold text-white mb-1">Ready to claim your credits?</p>
            <p className="text-sm text-white/70 mb-6">Takes 2 minutes. Our team handles everything else.</p>
            <CTAButton onClick={openModal} label="See How Much You Could Save" />
          </div>
        </TabSection>

        <TabSection
          title="Client Success Stories"
          subtitle="Real results from businesses that claimed their R&D credits with MainStreet"
          badge="Testimonials"
          isOpen={tab2Open}
          onToggle={() => setTab2Open((v) => !v)}
        >
          <SlideTestimonials onCTA={openModal} />
        </TabSection>
      </main>

      {/* Bottom CTA section */}
      <section className="py-20 px-4 border-t border-white/5" style={{ background: "#0A0D1A" }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest text-[#3DB87A] uppercase mb-4">No Commitment Required</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Ready to claim your cash?
          </h2>
          <p className="text-white/50 mb-8 text-lg">
            Fill out our 2-minute eligibility survey and we'll get back to you within 24 hours.
          </p>
          <CTAButton onClick={openModal} label="See How Much You Could Save" size="lg" />
        </div>
      </section>

      {/* Floating side CTA */}
      <AnimatePresence>
        {showFloating && (
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ duration: 0.3 }}
            className="fixed right-0 top-1/2 -translate-y-1/2 z-50"
          >
            <button
              type="button"
              onClick={openModal}
              className="flex flex-col items-center gap-1 text-white font-bold text-xs py-5 px-3 rounded-l-2xl shadow-2xl hover:opacity-90 transition-all hover:-translate-x-1 duration-200"
              style={{ background: CTA_GRADIENT, writingMode: "vertical-rl", textOrientation: "mixed" }}
            >
              <ArrowRight className="w-4 h-4 rotate-90" />
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
