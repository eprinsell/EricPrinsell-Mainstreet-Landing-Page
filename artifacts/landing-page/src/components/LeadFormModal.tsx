import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, ArrowRight, ArrowLeft, CheckCircle2, Loader2, Calendar } from "lucide-react";
import { useSubmitLead } from "@workspace/api-client-react";
import mainstreetLogo from "/m-logo.png";

const CALENDAR_LINK = "https://calendar.app.google/Xa6UQKg7G6wQR2Wr9";

const INDUSTRIES = [
  "Software / Technology",
  "Manufacturing",
  "Life Sciences / Biotech",
  "Engineering / Construction",
  "Food & Beverage",
  "Energy / Renewables",
  "Aerospace / Defense",
  "Other",
] as const;

const PAYROLL_RANGES = [
  "Under $250K",
  "$250K – $1M",
  "$1M – $5M",
  "$5M – $20M",
  "$20M+",
] as const;

const formSchema = z.object({
  companyName: z.string().min(1, "Required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  industry: z.enum(INDUSTRIES).optional(),
  industryOther: z.string().optional(),
  developingNewProduct: z.enum(["Yes", "No", "Not Sure"]).optional(),
  hasUsTechnicalWorkers: z.enum(["Yes", "No", "Not Sure"]).optional(),
  technicalUncertainty: z.enum(["Yes", "No", "Not Sure"]).optional(),
  payrollRange: z.enum(PAYROLL_RANGES).optional(),
  isProfitableOrEarlyStage: z.enum(["Profitable", "Early-Stage (<5 yrs, <$5M)", "Not Sure"]).optional(),
});

type FormData = z.infer<typeof formSchema>;

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  startStep?: number;
}

// ─── Question step config ──────────────────────────────────────────────────
const QUESTIONS = [
  {
    id: "industry",
    headline: "What industry are you in?",
    sub: "Select the option that best describes your business.",
    type: "choice-grid",
    field: "industry" as keyof FormData,
    options: INDUSTRIES as unknown as string[],
  },
  {
    id: "developingNewProduct",
    headline: "Are you developing new or improved products, software, or processes?",
    sub: "This includes internal tools, features, formulas, or technical processes.",
    type: "choice-3",
    field: "developingNewProduct" as keyof FormData,
    options: ["Yes", "No", "Not Sure"],
  },
  {
    id: "hasUsTechnicalWorkers",
    headline: "Do you have U.S.-based engineers, developers, or technical staff?",
    sub: "This includes W-2 employees or 1099 contractors doing hands-on technical work.",
    type: "choice-3",
    field: "hasUsTechnicalWorkers" as keyof FormData,
    options: ["Yes", "No", "Not Sure"],
  },
  {
    id: "technicalUncertainty",
    headline: "Have you had to experiment or iterate to solve technical challenges?",
    sub: "\"Can we build this?\", \"Will it work at scale?\", \"What approach is right?\"",
    type: "choice-3",
    field: "technicalUncertainty" as keyof FormData,
    options: ["Yes", "No", "Not Sure"],
  },
  {
    id: "payrollRange",
    headline: "What was your approximate total annual payroll last year?",
    sub: "This helps us estimate your potential credit range.",
    type: "choice-grid",
    field: "payrollRange" as keyof FormData,
    options: PAYROLL_RANGES as unknown as string[],
  },
  {
    id: "isProfitableOrEarlyStage",
    headline: "What best describes your business stage?",
    sub: "Both profitable businesses and early-stage startups may qualify.",
    type: "choice-3",
    field: "isProfitableOrEarlyStage" as keyof FormData,
    options: ["Profitable", "Early-Stage (<5 yrs, <$5M)", "Not Sure"],
  },
];

const TOTAL_STEPS = QUESTIONS.length + 1; // questions + contact step

// ─── Animation variants ────────────────────────────────────────────────────
const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
};

// ─── Choice button (Google-ad style) ──────────────────────────────────────
function ChoiceBtn({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-semibold text-[15px] transition-all duration-150 flex items-center gap-3 ${
        selected
          ? "border-[#3DB87A] bg-[#3DB87A]/8 text-[#1B4332]"
          : "border-gray-200 bg-white text-gray-700 hover:border-[#3DB87A]/50 hover:bg-[#3DB87A]/5"
      }`}
    >
      <span
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
          selected ? "border-[#3DB87A] bg-[#3DB87A]" : "border-gray-300"
        }`}
      >
        {selected && <span className="w-2 h-2 rounded-full bg-white" />}
      </span>
      {label}
    </button>
  );
}

// ─── Main component ────────────────────────────────────────────────────────
export function LeadFormModal({ isOpen, onClose, startStep = 0 }: LeadFormModalProps) {
  // 0 = intro, 1..N = questions, N+1 = contact, N+2 = success
  const [step, setStep] = useState(startStep);
  const [direction, setDirection] = useState(1);
  const { mutateAsync: submitLead, isPending } = useSubmitLead();

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    control,
    reset: resetForm,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
  });

  const watchedIndustry = watch("industry");

  useEffect(() => {
    if (isOpen) {
      setStep(startStep);
      setDirection(1);
      resetForm();
    }
  }, [isOpen, resetForm, startStep]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  const contactStepIndex = QUESTIONS.length + 1;
  const successStepIndex = QUESTIONS.length + 2;
  const disqualifiedStepIndex = QUESTIONS.length + 3;

  const countNos = (data: FormData) =>
    (["developingNewProduct", "hasUsTechnicalWorkers", "technicalUncertainty"] as const)
      .filter((k) => data[k] === "No").length;

  const goNext = async (validateFields?: (keyof FormData)[]) => {
    if (validateFields) {
      const valid = await trigger(validateFields);
      if (!valid) return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const goPrev = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const onSubmit = async (data: FormData) => {
    try {
      await submitLead({
        data: {
          companyName: data.companyName,
          email: data.email,
          phone: data.phone,
          industry: data.industry as any,
          industryOther: data.industryOther,
          developingNewProduct: data.developingNewProduct as any,
          hasUsTechnicalWorkers: data.hasUsTechnicalWorkers as any,
          technicalUncertainty: data.technicalUncertainty as any,
          isProfitableOrEarlyStage: data.isProfitableOrEarlyStage as any,
        },
      });
      setDirection(1);
      setStep(countNos(data) >= 2 ? disqualifiedStepIndex : successStepIndex);
    } catch {
      console.error("Submission failed");
    }
  };

  // Progress: 0 on intro, 100 on success/disqualified, otherwise based on current question
  const progressPct =
    step === 0 ? 0
    : step >= successStepIndex ? 100
    : Math.round(((step) / TOTAL_STEPS) * 100);

  const isTerminalStep = step === successStepIndex || step === disqualifiedStepIndex;

  const isQuestionStep = step >= 1 && step <= QUESTIONS.length;
  const currentQ = isQuestionStep ? QUESTIONS[step - 1] : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Form window — Google-ad card style */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 60, scale: 0.97 }}
        transition={{ type: "spring", damping: 30, stiffness: 340 }}
        className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        style={{ maxHeight: "96vh" }}
      >
        {/* Brand header bar */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 shrink-0">
          <img
            src={mainstreetLogo}
            alt="MainStreet"
            className="h-8 w-auto"
            style={{ mixBlendMode: "multiply" }}
          />
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress bar */}
        {step > 0 && !isTerminalStep && (
          <div className="h-[3px] bg-gray-100 shrink-0">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #3DB87A, #1B4332)" }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Step counter */}
        {step > 0 && !isTerminalStep && (
          <div className="px-5 pt-3 shrink-0">
            <span className="text-xs font-semibold text-gray-400 tracking-wide">
              {step <= QUESTIONS.length ? `${step} of ${QUESTIONS.length}` : "Final step"} · R&D Tax Credit Qualifier
            </span>
          </div>
        )}

        {/* Body — scrollable */}
        <div className="flex-1 overflow-y-auto">
          <form id="lead-form" onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait" custom={direction}>

              {/* ── INTRO ─────────────────────────────────────────────── */}
              {step === 0 && (
                <motion.div
                  key="intro"
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="px-5 pt-4 pb-8 flex flex-col items-center text-center"
                >
                  {/* Hero badge */}
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: "linear-gradient(135deg, #3DB87A22, #1B433222)" }}>
                    <span className="text-3xl">💡</span>
                  </div>

                  <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight mb-3">
                    Find Out If You Qualify for R&D Tax Credits
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-2 max-w-xs">
                    Answer 6 quick questions — takes under 2 minutes. We'll give you a free preliminary estimate of your potential credit.
                  </p>

                  {/* Social proof pill */}
                  <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 mb-7 mt-3">
                    <div className="flex -space-x-1.5">
                      {["#4CAF50", "#2196F3", "#FF9800"].map((c, i) => (
                        <div key={i} className="w-5 h-5 rounded-full border-2 border-white" style={{ background: c }} />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-gray-600">Trusted by 500+ companies</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => goNext()}
                    className="w-full text-white font-bold py-4 rounded-2xl text-base flex items-center justify-center gap-2 transition-all hover:opacity-90 shadow-lg hover:shadow-xl"
                    style={{ background: "linear-gradient(135deg, #3DB87A, #1B4332)" }}
                  >
                    Get Started <ArrowRight className="w-5 h-5" />
                  </button>

                  <p className="mt-4 text-xs text-gray-400">
                    No commitment · No credit card · 100% free
                  </p>

                  {/* Credibility row */}
                  <div className="mt-6 pt-5 border-t border-gray-100 w-full grid grid-cols-3 gap-3 text-center">
                    {[
                      { stat: "$22B", label: "annual program" },
                      { stat: "15–20%", label: "success fee only" },
                      { stat: "$1M", label: "audit protection" },
                    ].map((item) => (
                      <div key={item.stat}>
                        <div className="text-base font-extrabold text-[#1B4332]">{item.stat}</div>
                        <div className="text-[11px] text-gray-400 leading-tight">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* ── QUESTION STEPS ────────────────────────────────────── */}
              {isQuestionStep && currentQ && (
                <motion.div
                  key={`q-${step}`}
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="px-5 pt-4 pb-8"
                >
                  <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-1.5 leading-snug">
                    {currentQ.headline}
                  </h3>
                  <p className="text-sm text-gray-500 mb-5 leading-relaxed">{currentQ.sub}</p>

                  <Controller
                    name={currentQ.field}
                    control={control}
                    render={({ field }) => (
                      <div className={`flex flex-col gap-2.5 ${currentQ.type === "choice-3" ? "" : ""}`}>
                        {currentQ.options.map((opt) => (
                          <ChoiceBtn
                            key={opt}
                            label={opt}
                            selected={field.value === opt}
                            onClick={() => {
                              field.onChange(opt);
                              // Auto-advance after a short delay
                              setTimeout(() => {
                                setDirection(1);
                                setStep((s) => s + 1);
                              }, 320);
                            }}
                          />
                        ))}
                      </div>
                    )}
                  />

                  {/* "Other industry" extra field */}
                  {currentQ.field === "industry" && watchedIndustry === "Other" && (
                    <div className="mt-4">
                      <input
                        {...register("industryOther")}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3DB87A]/40 focus:border-[#3DB87A]"
                        placeholder="Describe your industry"
                      />
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── CONTACT STEP ──────────────────────────────────────── */}
              {step === contactStepIndex && (
                <motion.div
                  key="contact"
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="px-5 pt-4 pb-8"
                >
                  <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-1.5">
                    Almost there — where do we send your estimate?
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    We'll send your free preliminary R&D credit estimate within 24 hours.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company Name *</label>
                      <input
                        {...register("companyName")}
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3DB87A]/40 focus:border-[#3DB87A] transition-all"
                        placeholder="Acme Corp"
                      />
                      {errors.companyName && (
                        <p className="text-xs text-red-500 mt-1">{errors.companyName.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Work Email *</label>
                      <input
                        {...register("email")}
                        type="email"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3DB87A]/40 focus:border-[#3DB87A] transition-all"
                        placeholder="you@company.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                        Phone <span className="font-normal text-gray-400">(optional — for discovery call)</span>
                      </label>
                      <input
                        {...register("phone")}
                        type="tel"
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3DB87A]/40 focus:border-[#3DB87A] transition-all"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Privacy note */}
                  <p className="mt-4 text-[11px] text-gray-400 leading-relaxed">
                    By submitting, you agree to our{" "}
                    <a href="https://www.mainstreet.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">
                      Privacy Policy
                    </a>
                    . We never sell your data.
                  </p>

                  <button
                    type="submit"
                    form="lead-form"
                    disabled={isPending}
                    className="mt-6 w-full text-white font-bold py-4 rounded-2xl text-base flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, #3DB87A, #1B4332)" }}
                  >
                    {isPending ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> Submitting…</>
                    ) : (
                      <>See My Credit Estimate <ArrowRight className="w-5 h-5" /></>
                    )}
                  </button>
                </motion.div>
              )}

              {/* ── SUCCESS ───────────────────────────────────────────── */}
              {step === disqualifiedStepIndex && (
                <motion.div
                  key="disqualified"
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="px-5 pt-6 pb-10 flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 14, stiffness: 200, delay: 0.1 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-5 bg-amber-100"
                  >
                    <svg className="w-8 h-8 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                    </svg>
                  </motion.div>

                  <h3 className="text-xl font-extrabold text-gray-900 tracking-tight mb-4 leading-snug max-w-xs">
                    Not Eligible at This Time
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-xs">
                    At this time, your company does not satisfy the IRS 4-part requirements to claim an R&D Tax Credit. Please let us know if anything changes in the future.
                  </p>
                  <div className="w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 mb-6 text-left">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">The IRS 4-Part Test requires:</p>
                    <ul className="space-y-1.5 text-sm text-gray-700">
                      <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">•</span> Permitted purpose (new/improved product or process)</li>
                      <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">•</span> Technological in nature (engineering, science, etc.)</li>
                      <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">•</span> Elimination of technical uncertainty</li>
                      <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">•</span> Process of experimentation</li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-3 rounded-2xl border-2 border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors mb-3"
                  >
                    Close
                  </button>
                  <p className="text-xs text-gray-400">
                    Questions?{" "}
                    <a href="mailto:eric.prinsell@bench.co" className="text-[#3DB87A] font-medium hover:underline">
                      eric.prinsell@bench.co
                    </a>
                  </p>
                </motion.div>
              )}

              {step === successStepIndex && (
                <motion.div
                  key="success"
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                  className="px-5 pt-6 pb-10 flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 14, stiffness: 200, delay: 0.1 }}
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                    style={{ background: "linear-gradient(135deg, #3DB87A, #1B4332)" }}
                  >
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </motion.div>

                  <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight mb-3">
                    You're in the queue!
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-xs">
                    Your responses have been received. We'll review your profile and send a free preliminary estimate within 24 hours.
                  </p>

                  <a
                    href={CALENDAR_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-white font-bold py-4 rounded-2xl text-base flex items-center justify-center gap-2 transition-all hover:opacity-90 shadow-lg mb-3"
                    style={{ background: "linear-gradient(90deg, #4f6ef7, #3DB87A)" }}
                  >
                    <Calendar className="w-5 h-5" />
                    Book a Free Discovery Call
                  </a>

                  <a
                    href="https://app.mainstreet.com/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-2xl border-2 text-base font-bold flex items-center justify-center gap-2 transition-all hover:bg-gray-50 mb-2"
                    style={{ borderColor: "#3DB87A", color: "#1B4332" }}
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    Start the Process Yourself
                  </a>
                  <p className="text-xs text-gray-400 mb-2">Create a free account &amp; complete the process online</p>

                  <div className="mt-6 pt-5 border-t border-gray-100 w-full text-center">
                    <p className="text-xs text-gray-400">
                      Questions? Email{" "}
                      <a href="mailto:eric.prinsell@bench.co" className="text-[#3DB87A] font-medium hover:underline">
                        eric.prinsell@bench.co
                      </a>
                    </p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </form>
        </div>

        {/* Bottom nav — Back + Skip (only on question steps) */}
        {isQuestionStep && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100 shrink-0 bg-white">
            <button
              type="button"
              onClick={goPrev}
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button
              type="button"
              onClick={() => { setDirection(1); setStep((s) => s + 1); }}
              className="text-sm font-semibold text-[#3DB87A] hover:text-[#1B4332] transition-colors"
            >
              Skip
            </button>
          </div>
        )}

        {/* Back button on contact step */}
        {step === contactStepIndex && (
          <div className="px-5 py-4 border-t border-gray-100 shrink-0 bg-white">
            <button
              type="button"
              onClick={goPrev}
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
