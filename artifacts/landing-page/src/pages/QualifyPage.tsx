import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, ArrowLeft, CheckCircle2, Loader2, Calendar } from "lucide-react";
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

const QUESTIONS = [
  {
    id: "industry",
    headline: "What industry are you in?",
    sub: "Select the option that best describes your business.",
    field: "industry" as keyof FormData,
    options: INDUSTRIES as unknown as string[],
  },
  {
    id: "developingNewProduct",
    headline: "Are you developing new or improved products, software, or processes?",
    sub: "This includes internal tools, new features, formulas, or technical processes.",
    field: "developingNewProduct" as keyof FormData,
    options: ["Yes", "No", "Not Sure"],
  },
  {
    id: "hasUsTechnicalWorkers",
    headline: "Do you have U.S.-based engineers, developers, or technical staff?",
    sub: "Includes W-2 employees or 1099 contractors doing hands-on technical work.",
    field: "hasUsTechnicalWorkers" as keyof FormData,
    options: ["Yes", "No", "Not Sure"],
  },
  {
    id: "technicalUncertainty",
    headline: "Have you had to experiment or iterate to solve technical challenges?",
    sub: '"Can we build this?" "Will it work at scale?" "What approach is right?"',
    field: "technicalUncertainty" as keyof FormData,
    options: ["Yes", "No", "Not Sure"],
  },
  {
    id: "payrollRange",
    headline: "What was your approximate total annual payroll last year?",
    sub: "This helps us estimate your potential credit range.",
    field: "payrollRange" as keyof FormData,
    options: PAYROLL_RANGES as unknown as string[],
  },
  {
    id: "isProfitableOrEarlyStage",
    headline: "What best describes your business stage?",
    sub: "Both profitable businesses and early-stage startups may qualify.",
    field: "isProfitableOrEarlyStage" as keyof FormData,
    options: ["Profitable", "Early-Stage (<5 yrs, <$5M)", "Not Sure"],
  },
];

const TOTAL_Q = QUESTIONS.length;
// steps: 1..TOTAL_Q = questions, TOTAL_Q+1 = contact, TOTAL_Q+2 = success, TOTAL_Q+3 = disqualified
const CONTACT_STEP = TOTAL_Q + 1;
const SUCCESS_STEP = TOTAL_Q + 2;
const DISQUALIFIED_STEP = TOTAL_Q + 3;

const countNos = (data: FormData) =>
  (["developingNewProduct", "hasUsTechnicalWorkers", "technicalUncertainty"] as const)
    .filter((k) => data[k] === "No").length;

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 50 : -50 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -50 : 50 }),
};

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

export default function QualifyPage() {
  // Start directly at step 1 (first question)
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const { mutateAsync: submitLead, isPending } = useSubmitLead();

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    control,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
  });

  const watchedIndustry = watch("industry");

  const goNext = async (validateFields?: (keyof FormData)[]) => {
    if (validateFields) {
      const valid = await trigger(validateFields);
      if (!valid) return;
    }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const goPrev = () => {
    if (step <= 1) return;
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
      setStep(countNos(data) >= 2 ? DISQUALIFIED_STEP : SUCCESS_STEP);
    } catch {
      console.error("Submission failed");
    }
  };

  const isQuestionStep = step >= 1 && step <= TOTAL_Q;
  const currentQ = isQuestionStep ? QUESTIONS[step - 1] : null;
  const progressPct = step >= SUCCESS_STEP ? 100 : Math.round((step / (TOTAL_Q + 1)) * 100);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "linear-gradient(160deg, #0D1F17 0%, #1B4332 40%, #0f3024 100%)" }}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 shrink-0">
        <a href="/" aria-label="MainStreet home">
          <img
            src={mainstreetLogo}
            alt="MainStreet"
            className="h-9 w-auto"
            style={{ filter: "brightness(0) invert(1)", opacity: 0.9 }}
          />
        </a>
        {step < SUCCESS_STEP && step !== DISQUALIFIED_STEP && (
          <span className="text-sm font-medium text-white/50">
            {isQuestionStep ? `${step} of ${TOTAL_Q}` : "Final step"}
          </span>
        )}
      </header>

      {/* Progress bar */}
      {step < SUCCESS_STEP && step !== DISQUALIFIED_STEP && (
        <div className="h-[3px] bg-white/10 shrink-0 mx-0">
          <motion.div
            className="h-full"
            style={{ background: "linear-gradient(90deg, #3DB87A, #7EEAA8)" }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
      )}

      {/* Main content — centered card */}
      <div className="flex-1 flex items-start justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-md">

          {/* Top label */}
          {step < SUCCESS_STEP && step !== DISQUALIFIED_STEP && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 flex items-center gap-2"
            >
              <span className="inline-flex items-center gap-1.5 bg-[#3DB87A]/20 text-[#7EEAA8] text-xs font-semibold px-3 py-1 rounded-full border border-[#3DB87A]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3DB87A] animate-pulse" />
                R&D Tax Credit Qualifier
              </span>
            </motion.div>
          )}

          {/* Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <form id="qualify-form" onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait" custom={direction}>

                {/* ── QUESTION STEPS ──────────────────────────────── */}
                {isQuestionStep && currentQ && (
                  <motion.div
                    key={`q-${step}`}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="px-6 pt-7 pb-4"
                  >
                    {/* Step dots */}
                    <div className="flex gap-1.5 mb-5">
                      {QUESTIONS.map((_, i) => (
                        <div
                          key={i}
                          className="h-1 rounded-full flex-1 transition-all duration-300"
                          style={{
                            background: i < step ? "#3DB87A" : i === step - 1 ? "#3DB87A" : "#E5E7EB",
                          }}
                        />
                      ))}
                    </div>

                    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-2 leading-snug">
                      {currentQ.headline}
                    </h2>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed">{currentQ.sub}</p>

                    <Controller
                      name={currentQ.field}
                      control={control}
                      render={({ field }) => (
                        <div className="flex flex-col gap-2.5">
                          {currentQ.options.map((opt) => (
                            <ChoiceBtn
                              key={opt}
                              label={opt}
                              selected={field.value === opt}
                              onClick={() => {
                                field.onChange(opt);
                                setTimeout(() => {
                                  setDirection(1);
                                  setStep((s) => s + 1);
                                }, 300);
                              }}
                            />
                          ))}
                        </div>
                      )}
                    />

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

                {/* ── CONTACT STEP ──────────────────────────────────── */}
                {step === CONTACT_STEP && (
                  <motion.div
                    key="contact"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="px-6 pt-7 pb-6"
                  >
                    {/* Step dots — all filled */}
                    <div className="flex gap-1.5 mb-5">
                      {QUESTIONS.map((_, i) => (
                        <div key={i} className="h-1 rounded-full flex-1" style={{ background: "#3DB87A" }} />
                      ))}
                    </div>

                    <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-1.5">
                      Almost there — where do we send your estimate?
                    </h2>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed">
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
                          Phone{" "}
                          <span className="font-normal text-gray-400">(optional — for discovery call)</span>
                        </label>
                        <input
                          {...register("phone")}
                          type="tel"
                          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3DB87A]/40 focus:border-[#3DB87A] transition-all"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>

                    <p className="mt-4 text-[11px] text-gray-400 leading-relaxed">
                      By submitting, you agree to our{" "}
                      <a
                        href="https://www.mainstreet.com/legal/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-gray-600"
                      >
                        Privacy Policy
                      </a>
                      . We never sell your data.
                    </p>

                    <button
                      type="submit"
                      form="qualify-form"
                      disabled={isPending}
                      className="mt-6 w-full text-white font-bold py-4 rounded-2xl text-base flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60 shadow-lg"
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

                {/* ── DISQUALIFIED ──────────────────────────────────── */}
                {step === DISQUALIFIED_STEP && (
                  <motion.div
                    key="disqualified"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-6 pt-10 pb-10 flex flex-col items-center text-center"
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

                    <a
                      href="/"
                      className="w-full py-3 rounded-2xl border-2 border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors text-center mb-3"
                    >
                      Back to Home
                    </a>
                    <p className="text-xs text-gray-400">
                      Questions?{" "}
                      <a href="mailto:eric.prinsell@bench.co" className="text-[#3DB87A] font-medium hover:underline">
                        eric.prinsell@bench.co
                      </a>
                    </p>
                  </motion.div>
                )}

                {/* ── SUCCESS ───────────────────────────────────────── */}
                {step === SUCCESS_STEP && (
                  <motion.div
                    key="success"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.22 }}
                    className="px-6 pt-10 pb-10 flex flex-col items-center text-center"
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
                      className="w-full py-4 rounded-2xl border-2 text-base font-bold flex items-center justify-center gap-2 transition-all hover:bg-gray-50 mb-2 text-center"
                      style={{ borderColor: "#3DB87A", color: "#1B4332" }}
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      Start the Process Yourself
                    </a>
                    <p className="text-xs text-gray-400 mb-2">Create a free account &amp; complete the process online</p>

                    <p className="mt-6 text-xs text-gray-400">
                      Questions?{" "}
                      <a
                        href="mailto:eric.prinsell@bench.co"
                        className="text-[#3DB87A] font-medium hover:underline"
                      >
                        eric.prinsell@bench.co
                      </a>
                    </p>
                  </motion.div>
                )}

              </AnimatePresence>
            </form>

            {/* Bottom nav */}
            {(isQuestionStep || step === CONTACT_STEP) && step < SUCCESS_STEP && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/60">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={step <= 1}
                  className="flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                {isQuestionStep && (
                  <button
                    type="button"
                    onClick={() => { setDirection(1); setStep((s) => s + 1); }}
                    className="text-sm font-semibold text-[#3DB87A] hover:text-[#1B4332] transition-colors"
                  >
                    Skip →
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Trust badges below card */}
          {step < SUCCESS_STEP && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 grid grid-cols-3 gap-3 text-center"
            >
              {[
                { stat: "No cost", label: "to find out" },
                { stat: "$50K+", label: "avg credit" },
                { stat: "2 min", label: "to complete" },
              ].map((item) => (
                <div key={item.stat} className="bg-white/10 rounded-2xl py-3 px-2">
                  <div className="text-base font-extrabold text-white">{item.stat}</div>
                  <div className="text-[11px] text-white/60 leading-tight mt-0.5">{item.label}</div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-5 text-white/30 text-xs">
        mainstreet.com · Confidential
      </footer>
    </div>
  );
}
